import { kAnnounceType, kTimeConstants } from '../core/consts';
import { AnnounceService } from './announce_service';

export class TimeManager {
    private announcer: AnnounceService;
    private timeState: TimeState;

    constructor(announcer: AnnounceService) {
        this.announcer = announcer;
        this.timeState = new TimeState(false, 0);
    }

    proceed(time) {
        const newTimeState = new TimeState(false, time);
        // this.announcer.announce(kAnnounceType.rune);

        if (this.timeState.clockTime != newTimeState.clockTime) {
            this.timeState = newTimeState;
            this._onGameTimeChanged(newTimeState);
            // this.announcer.announce(kAnnounceType.rune);
        }
    }

    _onGameTimeChanged({ clockTime, dayTime }) {
        if (clockTime == kTimeConstants.gameStart) {
            this._logLine('Game start');
        }

        if (clockTime > 60) {
            if ((clockTime + kTimeConstants.timeBeforeRuneAnnounce) % kTimeConstants.runeSpawn == 0) {
                this.announcer.announce(kAnnounceType.rune);
                this._logLine('Rune announce');
            }

            if (clockTime <= kTimeConstants.announceLotusMaxTime && (clockTime + kTimeConstants.timeBeforeLotusAnnounce) % kTimeConstants.lotusSpawn == 0) {
                this.announcer.announce(kAnnounceType.lotus);
                this._logLine('Lotus announce');
            }

            if (clockTime <= kTimeConstants.announceStackMaxTime && clockTime > 60 && (clockTime + kTimeConstants.timeBeforeStackAnnounce) % 60 == 0) {
                this.announcer.announce(kAnnounceType.stack);
                this._logLine('Stack announce');
            }

            if (clockTime <= kTimeConstants.announceCatapultMaxTime && clockTime % kTimeConstants.catapultSpawn == 0) {
                this.announcer.announce(kAnnounceType.catapult);
                this._logLine('Catapult announce');
            }

            if ((clockTime + kTimeConstants.timeBeforeMindRuneAnnounce) % kTimeConstants.mindRuneSpawn == 0) {
                this.announcer.announce(kAnnounceType.mindRune);
                this._logLine('Mind Rune announce');
            }

            if (clockTime == kTimeConstants.t1Announce) {
                this.announcer.announce(kAnnounceType.t1);
                this._logLine('Tier 1 Neutrals announce');
            } else if (clockTime == kTimeConstants.t2Announce) {
                this.announcer.announce(kAnnounceType.t2);
                this._logLine('Tier 2 Neutrals announce');
            } else if (clockTime == kTimeConstants.t3Announce) {
                this.announcer.announce(kAnnounceType.t3);
                this._logLine('Tier 3 Neutrals announce');
            } else if (clockTime == kTimeConstants.t4Announce) {
                this.announcer.announce(kAnnounceType.t4);
                this._logLine('Tier 4 Neutrals announce');
            } else if (clockTime == kTimeConstants.t5Announce) {
                this.announcer.announce(kAnnounceType.t5);
                this._logLine('Tier 5 Neutrals announce');
            }
        }
    }

    _logLine(text: string) {
        console.log(text);
    }
}

class TimeState {
    public clockTime: number;
    public dayTime: boolean;

    constructor(dayTime: boolean, clockTime: number) {
        this.clockTime = clockTime;
        this.dayTime = dayTime;
    }
}