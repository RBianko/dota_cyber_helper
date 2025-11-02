import { stat } from "fs";

export class GameStateManager {
    state: Maps;

    constructor() {
        this.state = {
            name: null,
            matchid: null,
            game_state: null,
            paused: null,
            win_team: null,
            customgamename: null,
            nightstalker_night: null,
            radiant_score: null,
            dire_score: null,
            game_time: null,
            clock_time: null,
            daytime: null,
            ward_purchase_cooldown: null,
        }
    }

    public setState(state: Maps) {
        // DOTA_GAMERULES_STATE_HERO_SELECTION
        // DOTA_GAMERULES_STATE_STRATEGY_TIME 
        // DOTA_GAMERULES_STATE_TEAM_SHOWCASE
        // DOTA_GAMERULES_STATE_PRE_GAME
        // DOTA_GAMERULES_STATE_GAME_IN_PROGRESS

        if (this.state == null) {
            this.state = state;
        }


        if (this.state.game_state != state.game_state) {
            this.state = state;

            console.log('GameStateManager: NEW STATE: ' + state.game_state);
        }
    }
} 