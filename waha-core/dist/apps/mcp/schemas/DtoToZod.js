"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DtoToZod = DtoToZod;
require("reflect-metadata");
const storage_1 = require("class-transformer/cjs/storage");
const class_validator_1 = require("class-validator");
const zod_1 = require("zod");
function constraintKey(c) {
    return c.type === 'customValidation' ? c.name : c.type;
}
const CV_IS_STRING = 'isString';
const CV_IS_BOOLEAN = 'isBoolean';
const CV_IS_NUMBER = 'isNumber';
const CV_IS_INT = 'isInt';
const CV_IS_ARRAY = 'isArray';
const CV_IS_ENUM = 'isEnum';
const CV_NESTED = 'nestedValidation';
const CV_OPTIONAL = 'conditionalValidation';
const CV_IS_URL = 'isUrl';
const CV_MAX_LENGTH = 'maxLength';
const CV_MATCHES = 'matches';
const CV_IS_IN = 'isIn';
const SW_PROPS = 'swagger/apiModelProperties';
const SW_PROPS_ARRAY = 'swagger/apiModelPropertiesArray';
const METADATA_FACTORY_NAME = '_OPENAPI_METADATA_FACTORY';
function collectPropertyNames(cls) {
    var _a;
    const names = new Set();
    let proto = cls.prototype;
    while (proto && proto !== Object.prototype) {
        const arr = (_a = Reflect.getMetadata(SW_PROPS_ARRAY, proto)) !== null && _a !== void 0 ? _a : [];
        for (const entry of arr) {
            names.add(entry.startsWith(':') ? entry.slice(1) : entry);
        }
        proto = Object.getPrototypeOf(proto);
    }
    const cvAll = (0, class_validator_1.getMetadataStorage)().getTargetValidationMetadatas(cls, '', false, false);
    for (const meta of cvAll) {
        names.add(meta.propertyName);
    }
    for (const key of Object.keys(getClassFactoryMeta(cls))) {
        names.add(key);
    }
    return [...names];
}
function getClassFactoryMeta(cls) {
    const result = {};
    let ctor = cls;
    while (ctor && ctor !== Object) {
        const factory = ctor[METADATA_FACTORY_NAME];
        if (typeof factory === 'function') {
            const meta = factory();
            for (const [key, val] of Object.entries(meta)) {
                if (!(key in result))
                    result[key] = val;
            }
        }
        ctor = Object.getPrototypeOf(ctor);
    }
    return result;
}
function getConstraints(cls, prop) {
    const all = (0, class_validator_1.getMetadataStorage)().getTargetValidationMetadatas(cls, '', false, false);
    return all.filter((m) => m.propertyName === prop);
}
function getTypeMeta(cls, prop) {
    let ctor = cls;
    while (ctor && ctor !== Object && typeof ctor.prototype !== 'undefined') {
        const meta = storage_1.defaultMetadataStorage.findTypeMetadata(ctor, prop);
        if (meta === null || meta === void 0 ? void 0 : meta.typeFunction)
            return meta;
        ctor = Object.getPrototypeOf(ctor);
    }
    return undefined;
}
function getApiPropertyMeta(cls, prop) {
    let proto = cls.prototype;
    while (proto && proto !== Object.prototype) {
        const meta = Reflect.getMetadata(SW_PROPS, proto, prop);
        if (meta !== undefined)
            return meta;
        proto = Object.getPrototypeOf(proto);
    }
    return undefined;
}
function getDesignType(cls, prop) {
    let proto = cls.prototype;
    while (proto && proto !== Object.prototype) {
        const type = Reflect.getMetadata('design:type', proto, prop);
        if (type !== undefined)
            return type;
        proto = Object.getPrototypeOf(proto);
    }
    return undefined;
}
function getInstanceDefault(cls, prop) {
    try {
        const instance = new cls();
        const val = instance[prop];
        return val !== undefined ? val : undefined;
    }
    catch (_a) {
        return undefined;
    }
}
function inferFromDesignType(type) {
    if (type === String)
        return zod_1.z.string();
    if (type === Boolean)
        return zod_1.z.boolean();
    if (type === Number)
        return zod_1.z.number();
    if (type === Array)
        return zod_1.z.array(zod_1.z.unknown());
    if (type === Object)
        return zod_1.z.record(zod_1.z.string(), zod_1.z.unknown());
    return zod_1.z.unknown();
}
function buildStringSchema(cs) {
    let schema = zod_1.z.string();
    for (const c of cs) {
        const key = constraintKey(c);
        if (key === CV_IS_URL) {
            schema = schema.url();
        }
        else if (key === CV_MAX_LENGTH) {
            schema = schema.max(c.constraints[0]);
        }
        else if (key === CV_MATCHES) {
            schema = schema.regex(c.constraints[0]);
        }
    }
    return schema;
}
function buildEnumSchema(cs) {
    const c = cs.find((m) => constraintKey(m) === CV_IS_ENUM);
    if (!c)
        return zod_1.z.string();
    return zod_1.z.nativeEnum(c.constraints[0]);
}
function resolveElementSchema(cls, prop, cs) {
    const types = new Set(cs.map(constraintKey));
    if (types.has(CV_NESTED)) {
        const meta = getTypeMeta(cls, prop);
        if (meta === null || meta === void 0 ? void 0 : meta.typeFunction)
            return DtoToZod(meta.typeFunction());
        return zod_1.z.record(zod_1.z.string(), zod_1.z.unknown());
    }
    if (types.has(CV_IS_ENUM))
        return buildEnumSchema(cs);
    const isStringLike = types.has(CV_IS_STRING) ||
        types.has(CV_IS_URL) ||
        types.has(CV_MAX_LENGTH) ||
        types.has(CV_MATCHES);
    if (isStringLike)
        return buildStringSchema(cs);
    if (types.has(CV_IS_BOOLEAN))
        return zod_1.z.boolean();
    if (types.has(CV_IS_NUMBER) || types.has(CV_IS_INT))
        return zod_1.z.number();
    return undefined;
}
function resolveElementFromTypeMeta(cls, prop) {
    const meta = getTypeMeta(cls, prop);
    if (!(meta === null || meta === void 0 ? void 0 : meta.typeFunction))
        return undefined;
    const ctor = meta.typeFunction();
    if (ctor === String)
        return zod_1.z.string();
    if (ctor === Number)
        return zod_1.z.number();
    if (ctor === Boolean)
        return zod_1.z.boolean();
    return DtoToZod(ctor);
}
function resolveFromSwaggerType(type) {
    if (!type)
        return undefined;
    if (typeof type === 'function' && type.name === 'type') {
        return resolveFromSwaggerType(type());
    }
    if (Array.isArray(type) && type.length === 1) {
        const elem = resolveFromSwaggerType(type[0]);
        return zod_1.z.array(elem !== null && elem !== void 0 ? elem : zod_1.z.unknown());
    }
    if (type === String)
        return zod_1.z.string();
    if (type === Boolean)
        return zod_1.z.boolean();
    if (type === Number)
        return zod_1.z.number();
    if (type === Array)
        return zod_1.z.array(zod_1.z.unknown());
    if (type === Object)
        return zod_1.z.record(zod_1.z.string(), zod_1.z.unknown());
    if (type === 'string')
        return zod_1.z.string();
    if (type === 'number')
        return zod_1.z.number();
    if (type === 'boolean')
        return zod_1.z.boolean();
    if (type === 'integer')
        return zod_1.z.number().int();
    if (typeof type === 'function') {
        try {
            return DtoToZod(type);
        }
        catch (_a) {
            return undefined;
        }
    }
    return undefined;
}
function buildPropertySchema(cls, prop, cs, apiMeta, factoryMeta) {
    var _a, _b, _c, _d, _e;
    const ownCs = cs.filter((c) => !c.each);
    const ownTypes = new Set(ownCs.map(constraintKey));
    const isArray = ownTypes.has(CV_IS_ARRAY) || (apiMeta === null || apiMeta === void 0 ? void 0 : apiMeta.isArray) === true;
    if (isArray) {
        const eachCs = cs.filter((c) => c.each);
        const elemSchema = (_b = (_a = resolveElementSchema(cls, prop, eachCs)) !== null && _a !== void 0 ? _a : resolveElementFromTypeMeta(cls, prop)) !== null && _b !== void 0 ? _b : zod_1.z.unknown();
        return zod_1.z.array(elemSchema);
    }
    return ((_e = (_d = (_c = resolveElementSchema(cls, prop, ownCs)) !== null && _c !== void 0 ? _c : resolveFromSwaggerType(apiMeta === null || apiMeta === void 0 ? void 0 : apiMeta.type)) !== null && _d !== void 0 ? _d : resolveFromSwaggerType(factoryMeta === null || factoryMeta === void 0 ? void 0 : factoryMeta.type)) !== null && _e !== void 0 ? _e : inferFromDesignType(getDesignType(cls, prop)));
}
function DtoToZod(cls) {
    var _a, _b, _c;
    const shape = {};
    const factoryAll = getClassFactoryMeta(cls);
    for (const prop of collectPropertyNames(cls)) {
        const cs = getConstraints(cls, prop);
        const apiMeta = getApiPropertyMeta(cls, prop);
        const factoryMeta = factoryAll[prop];
        const isOptional = cs.some((c) => constraintKey(c) === CV_OPTIONAL) ||
            (apiMeta === null || apiMeta === void 0 ? void 0 : apiMeta.required) === false ||
            (factoryMeta === null || factoryMeta === void 0 ? void 0 : factoryMeta.required) === false;
        let schema = buildPropertySchema(cls, prop, cs, apiMeta, factoryMeta);
        if (isOptional) {
            schema = schema.optional();
            const defaultVal = (_b = (_a = apiMeta === null || apiMeta === void 0 ? void 0 : apiMeta.default) !== null && _a !== void 0 ? _a : factoryMeta === null || factoryMeta === void 0 ? void 0 : factoryMeta.default) !== null && _b !== void 0 ? _b : getInstanceDefault(cls, prop);
            if (defaultVal !== undefined) {
                schema = schema.default(defaultVal);
            }
        }
        const desc = (_c = apiMeta === null || apiMeta === void 0 ? void 0 : apiMeta.description) !== null && _c !== void 0 ? _c : factoryMeta === null || factoryMeta === void 0 ? void 0 : factoryMeta.description;
        if (desc)
            schema = schema.describe(desc);
        shape[prop] = schema;
    }
    return zod_1.z.object(shape);
}
//# sourceMappingURL=DtoToZod.js.map