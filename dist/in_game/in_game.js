"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.InGame = void 0;
const time_manager_1 = require("./time_manager");
const announce_service_1 = require("./announce_service");
const game_events_1 = require("./game_events");
const dota_match_1 = require("./entity/dota_match");
const game_state_manager_1 = require("./game_state_manager");
const file_service_1 = require("./file_service");
class InGame {
    constructor() {
    }
    static instance() {
        if (!this._instance) {
            this._instance = new InGame();
        }
        return this._instance;
    }
    run() {
        return __awaiter(this, void 0, void 0, function* () {
            console.log('InGame: run');
            this._announceService = new announce_service_1.AnnounceService(file_service_1.FileService.instance());
            this._gameStateManager = new game_state_manager_1.GameStateManager();
            this._timeManager = new time_manager_1.TimeManager(this._announceService);
            this._gameEventsListener = new game_events_1.GameEvents({
                onInfoUpdates: this.onInfoUpdates.bind(this),
                onNewEvents: this.onNewEvents.bind(this)
            });
            this._gameEventsListener.listen();
        });
    }
    onInfoUpdates(info) {
        console.log(`onInfoUpdates: ${JSON.stringify(info)}`);
    }
    onNewEvents(e) {
        const matchData = new dota_match_1.DotaMatch(e);
        if (matchData) {
            if (matchData.map) {
                this._gameStateManager.setState(matchData.map);
            }
            if (matchData.map && matchData.map.clock_time) {
                this._timeManager.proceed(matchData.map.clock_time);
            }
        }
    }
}
exports.InGame = InGame;
