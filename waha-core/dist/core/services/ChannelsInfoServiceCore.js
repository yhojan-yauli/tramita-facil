"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ChannelsInfoServiceCore = void 0;
const common_1 = require("@nestjs/common");
const channels_categories_1 = require("./channels.categories");
const channels_countries_1 = require("./channels.countries");
const channels_views_1 = require("./channels.views");
const COUNTRIES = Object.entries(channels_countries_1.CountriesByCode).map(([key, value]) => ({ code: key, name: value }));
const CATEGORIES = Object.entries(channels_categories_1.CategoriesByValue).map(([key, value]) => ({ value: key, name: value }));
const VIEWS = Object.entries(channels_views_1.ViewsByValue).map(([key, value]) => ({ value: key, name: value }));
let ChannelsInfoServiceCore = class ChannelsInfoServiceCore {
    async getCountries() {
        return COUNTRIES;
    }
    async getCategories() {
        return CATEGORIES;
    }
    async getViews() {
        return VIEWS;
    }
};
exports.ChannelsInfoServiceCore = ChannelsInfoServiceCore;
exports.ChannelsInfoServiceCore = ChannelsInfoServiceCore = __decorate([
    (0, common_1.Injectable)()
], ChannelsInfoServiceCore);
//# sourceMappingURL=ChannelsInfoServiceCore.js.map