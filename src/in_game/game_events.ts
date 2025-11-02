import { d2gsi } from '../dota2gsi';

interface GameEventsDelegate {
    onInfoUpdates(info: any): any;
    onNewEvents(e: any): any;
}

export class GameEvents {
    _onInfoUpdates: (info: any) => void;
    _onNewEvents: (e: any) => void;
    _server: any;

    constructor(delegate: GameEventsDelegate) {
        this._onInfoUpdates = delegate.onInfoUpdates
        this._onNewEvents = delegate.onNewEvents

        this._server = new d2gsi({});
    }

    public listen() {
        console.log('GamesEvents: listen');

        this._server.events.on('newclient', (client) => {
            console.log("New client connection, IP address: " + client.ip + ", Auth token: " + client.auth);

            client.on('newdata', (e) => {
                this._onNewEvents(e)
            });
        });
    }
}