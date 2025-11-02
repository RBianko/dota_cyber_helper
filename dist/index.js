"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const in_game_1 = require("./in_game/in_game");
const file_service_1 = require("./in_game/file_service");
file_service_1.FileService.instance().run();
in_game_1.InGame.instance().run();
