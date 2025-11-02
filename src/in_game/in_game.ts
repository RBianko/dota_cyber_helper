import { jsonViewer } from '../helpers/json_parser';
import { TimeManager } from './time_manager';
import { AnnounceService } from './announce_service';
import { GameEvents } from './game_events';
import { DotaMatch } from './entity/dota_match';
import { GameStateManager } from './game_state_manager';
import { FileService } from './file_service';

export class InGame {
  private static _instance: InGame;
  private _gameEventsListener: GameEvents;
  private _timeManager: TimeManager;
  private _announceService: AnnounceService;
  private _gameStateManager: GameStateManager;

  private constructor() {
  }

  public static instance() {
    if (!this._instance) {
      this._instance = new InGame();
    }

    return this._instance;
  }

  public async run() {
    console.log('InGame: run');

    this._announceService = new AnnounceService(
      FileService.instance(),
    );
    this._gameStateManager = new GameStateManager();
    this._timeManager = new TimeManager(this._announceService);
    this._gameEventsListener = new GameEvents(
      {
        onInfoUpdates: this.onInfoUpdates.bind(this),
        onNewEvents: this.onNewEvents.bind(this)
      },
    );

    this._gameEventsListener.listen();
  }

  public onInfoUpdates(info) {
    console.log(`onInfoUpdates: ${JSON.stringify(info)}`);
  }

  public onNewEvents(e) {
    const matchData = new DotaMatch(e);

    if (matchData) {
      // GAME STATE
      if (matchData.map) {
        this._gameStateManager.setState(matchData.map);
      }

      // TIMER STATE
      if (matchData.map && matchData.map.clock_time) {
        this._timeManager.proceed(matchData.map.clock_time);
      }
    }
  }
}

