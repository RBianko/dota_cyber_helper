"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GameEvents = void 0;
const dota2gsi_1 = require("../dota2gsi");
class GameEvents {
    constructor(delegate) {
        this._onInfoUpdates = delegate.onInfoUpdates;
        this._onNewEvents = delegate.onNewEvents;
        this._server = new dota2gsi_1.d2gsi({});
    }
    listen() {
        console.log('GamesEvents: listen');
        this._server.events.on('newclient', (client) => {
            console.log("New client connection, IP address: " + client.ip + ", Auth token: " + client.auth);
            client.on('newdata', (e) => {
                this._onNewEvents(e);
            });
        });
    }
}
exports.GameEvents = GameEvents;
