"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GameStateManager = void 0;
class GameStateManager {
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
        };
    }
    setState(state) {
        if (this.state == null) {
            this.state = state;
        }
        if (this.state.game_state != state.game_state) {
            this.state = state;
            console.log('GameStateManager: NEW STATE: ' + state.game_state);
        }
    }
}
exports.GameStateManager = GameStateManager;
