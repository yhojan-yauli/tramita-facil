"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const CommaSeparatedStrings_1 = require("./CommaSeparatedStrings");
describe('CommaSeparatedStrings', () => {
    it('should convert a single value to an array', () => {
        expect((0, CommaSeparatedStrings_1.CommaSeparatedStrings)({ value: 'image/jpeg' })).toEqual([
            'image/jpeg',
        ]);
    });
    it('should keep the repeated form as is', () => {
        expect((0, CommaSeparatedStrings_1.CommaSeparatedStrings)({ value: ['image/jpeg', 'image/png'] })).toEqual(['image/jpeg', 'image/png']);
    });
    it('should split comma separated values', () => {
        expect((0, CommaSeparatedStrings_1.CommaSeparatedStrings)({ value: 'image/jpeg,image/png' })).toEqual([
            'image/jpeg',
            'image/png',
        ]);
    });
    it('should split comma separated values in the repeated form', () => {
        expect((0, CommaSeparatedStrings_1.CommaSeparatedStrings)({ value: ['image/jpeg,image/png', 'video/mp4'] })).toEqual(['image/jpeg', 'image/png', 'video/mp4']);
    });
    it('should trim values and remove empty ones', () => {
        expect((0, CommaSeparatedStrings_1.CommaSeparatedStrings)({ value: 'image/jpeg, image/png,' })).toEqual([
            'image/jpeg',
            'image/png',
        ]);
    });
    it('should keep null and undefined as is', () => {
        expect((0, CommaSeparatedStrings_1.CommaSeparatedStrings)({ value: null })).toBeNull();
        expect((0, CommaSeparatedStrings_1.CommaSeparatedStrings)({ value: undefined })).toBeUndefined();
    });
});
//# sourceMappingURL=CommaSeparatedStrings.test.js.map