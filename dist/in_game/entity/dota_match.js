"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DotaMatch = void 0;
class DotaMatch {
    constructor(data) {
        this.buildings = data.buildings;
        this.provider = data.provider;
        this.map = data.map;
        this.player = data.player;
        this.hero = data.hero;
        this.abilities = data.abilities;
        this.items = data.items;
        this.draft = data.draft;
        this.wearables = data.wearables;
        this.previously = data.previously;
    }
}
exports.DotaMatch = DotaMatch;
