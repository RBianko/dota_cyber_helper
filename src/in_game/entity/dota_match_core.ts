interface Tower {
    health: number;
    max_health: number;
}

interface Rax {
    health: number;
    max_health: number;
}

interface Buildings {
    dire: {
        dota_badguys_tower2_top: Tower;
        dota_badguys_tower3_top: Tower;
        dota_badguys_tower1_mid: Tower;
        dota_badguys_tower2_mid: Tower;
        dota_badguys_tower3_mid: Tower;
        dota_badguys_tower2_bot: Tower;
        dota_badguys_tower3_bot: Tower;
        dota_badguys_tower4_top: Tower;
        dota_badguys_tower4_bot: Tower;
        bad_rax_melee_top: Rax;
        bad_rax_range_top: Rax;
        bad_rax_melee_mid: Rax;
        bad_rax_range_mid: Rax;
        bad_rax_melee_bot: Rax;
        bad_rax_range_bot: Rax;
    },
    radiant: {
        dota_goodguys_tower1_top: Tower;
        dota_goodguys_tower2_top: Tower;
        dota_goodguys_tower3_top: Tower;
        dota_goodguys_tower1_mid: Tower;
        dota_goodguys_tower2_mid: Tower;
        dota_goodguys_tower3_mid: Tower;
        dota_goodguys_tower1_bot: Tower;
        dota_goodguys_tower2_bot: Tower;
        dota_goodguys_tower3_bot: Tower;
        dota_goodguys_tower4_top: Tower;
        dota_goodguys_tower4_bot: Tower;
        good_rax_melee_top: Rax;
        good_rax_range_top: Rax;
        good_rax_melee_mid: Rax;
        good_rax_range_mid: Rax;
        good_rax_melee_bot: Rax;
        good_rax_range_bot: Rax;
    }
}

interface Provider {
    name: string;
    appid: number;
    version: number;
    timestamp: number;
}

interface Maps {
    name: string;
    matchid: string;
    game_time: number;
    clock_time: number;
    daytime: boolean;
    nightstalker_night: boolean;
    radiant_score: number;
    dire_score: number;
    game_state: string;
    paused: boolean;
    win_team: string;
    customgamename: string;
    ward_purchase_cooldown: number;
}

interface Player {
    steamid: string;
    accountid: string;
    name: string;
    activity: string;
    kills: number;
    deaths: number;
    assists: number;
    last_hits: number;
    denies: number;
    kill_streak: number;
    commands_issued: number;
    kill_list: object; // Define the type appropriately
    team_name: string;
    player_slot: number;
    team_slot: number;
    gold: number;
    gold_reliable: number;
    gold_unreliable: number;
    gold_from_hero_kills: number;
    gold_from_creep_kills: number;
    gold_from_income: number;
    gold_from_shared: number;
    gpm: number;
    xpm: number;
}

interface Hero {
    xpos: number;
    ypos: number;
    id: number;
    name: string;
    level: number;
    xp: number;
    alive: boolean;
    respawn_seconds: number;
    buyback_cost: number;
    buyback_cooldown: number;
    health: number;
    max_health: number;
    health_percent: number;
    mana: number;
    max_mana: number;
    mana_percent: number;
    silenced: boolean;
    stunned: boolean;
    disarmed: boolean;
    magicimmune: boolean;
    hexed: boolean;
    muted: boolean;
    break: boolean;
    aghanims_scepter: boolean;
    aghanims_shard: boolean;
    smoked: boolean;
    has_debuff: boolean;
    talent_1: boolean;
    talent_2: boolean;
    talent_3: boolean;
    talent_4: boolean;
    talent_5: boolean;
    talent_6: boolean;
    talent_7: boolean;
    talent_8: boolean;
    attributes_level: number;
}

interface Ability {
    name: string;
    level: number;
    can_cast: boolean;
    passive: boolean;
    ability_active: boolean;
    cooldown: number;
    ultimate: boolean;
}

interface Items {
    [key: string]: {
        name: string;
        purchaser?: number;
        item_level?: number;
        can_cast: boolean;
        cooldown: number;
        passive: boolean;
        item_charges?: number;
        charges?: number;
    };
}

interface Draft { }

interface Wearables {
    [key: string]: number;
}

interface PreviouslyMap {
    map: {
        game_time: number;
    };
}