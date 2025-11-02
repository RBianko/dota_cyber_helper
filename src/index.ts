import { InGame } from './in_game/in_game';
import { FileService } from './in_game/file_service';

FileService.instance().run();
InGame.instance().run();