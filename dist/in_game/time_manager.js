"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TimeManager = void 0;
const consts_1 = require("../core/consts");
class TimeManager {
    constructor(announcer) {
        this.announcer = announcer;
        this.timeState = new TimeState(false, 0);
    }
    proceed(time) {
        const newTimeState = new TimeState(false, time);
        if (this.timeState.clockTime != newTimeState.clockTime) {
            this.timeState = newTimeState;
            this._onGameTimeChanged(newTimeState);
        }
    }
    _onGameTimeChanged({ clockTime, dayTime }) {
        if (clockTime == consts_1.kTimeConstants.gameStart) {
            this._logLine('Game start');
        }
        if (clockTime > 60) {
            if ((clockTime + consts_1.kTimeConstants.timeBeforeRuneAnnounce) % consts_1.kTimeConstants.runeSpawn == 0) {
                this.announcer.announce(consts_1.kAnnounceType.rune);
                this._logLine('Rune announce');
            }
            if (clockTime <= consts_1.kTimeConstants.announceLotusMaxTime && (clockTime + consts_1.kTimeConstants.timeBeforeLotusAnnounce) % consts_1.kTimeConstants.lotusSpawn == 0) {
                this.announcer.announce(consts_1.kAnnounceType.lotus);
                this._logLine('Lotus announce');
            }
            if (clockTime <= consts_1.kTimeConstants.announceStackMaxTime && clockTime > 60 && (clockTime + consts_1.kTimeConstants.timeBeforeStackAnnounce) % 60 == 0) {
                this.announcer.announce(consts_1.kAnnounceType.stack);
                this._logLine('Stack announce');
            }
            if (clockTime <= consts_1.kTimeConstants.announceCatapultMaxTime && clockTime % consts_1.kTimeConstants.catapultSpawn == 0) {
                this.announcer.announce(consts_1.kAnnounceType.catapult);
                this._logLine('Catapult announce');
            }
            if ((clockTime + consts_1.kTimeConstants.timeBeforeMindRuneAnnounce) % consts_1.kTimeConstants.mindRuneSpawn == 0) {
                this.announcer.announce(consts_1.kAnnounceType.mindRune);
                this._logLine('Mind Rune announce');
            }
            if (clockTime == consts_1.kTimeConstants.t1Announce) {
                this.announcer.announce(consts_1.kAnnounceType.t1);
                this._logLine('Tier 1 Neutrals announce');
            }
            else if (clockTime == consts_1.kTimeConstants.t2Announce) {
                this.announcer.announce(consts_1.kAnnounceType.t2);
                this._logLine('Tier 2 Neutrals announce');
            }
            else if (clockTime == consts_1.kTimeConstants.t3Announce) {
                this.announcer.announce(consts_1.kAnnounceType.t3);
                this._logLine('Tier 3 Neutrals announce');
            }
            else if (clockTime == consts_1.kTimeConstants.t4Announce) {
                this.announcer.announce(consts_1.kAnnounceType.t4);
                this._logLine('Tier 4 Neutrals announce');
            }
            else if (clockTime == consts_1.kTimeConstants.t5Announce) {
                this.announcer.announce(consts_1.kAnnounceType.t5);
                this._logLine('Tier 5 Neutrals announce');
            }
        }
    }
    _logLine(text) {
        console.log(text);
    }
}
exports.TimeManager = TimeManager;
class TimeState {
    constructor(dayTime, clockTime) {
        this.clockTime = clockTime;
        this.dayTime = dayTime;
    }
}
