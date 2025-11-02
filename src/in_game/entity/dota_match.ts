export class DotaMatch {
    buildings: Buildings;
    provider: Provider;
    map: Maps;
    player: Player;
    hero: Hero;
    abilities: {
        ability0: Ability;
        ability1: Ability;
        ability2: Ability;
        ability3: Ability;
        ability4: Ability;
        ability5: Ability;
        ability6: Ability;
        ability7: Ability;
    };
    items: Items;
    draft: Draft;
    wearables: Wearables;
    previously: PreviouslyMap;

    constructor(data: any) {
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