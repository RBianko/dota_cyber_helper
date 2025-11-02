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
exports.AnnounceService = void 0;
const Sound = require("sound-play");
const consts_1 = require("../core/consts");
const keySender = require("node-key-sender");
class AnnounceService {
    constructor(fileService, soundAnnounce = true, chatAnnounce = true) {
        this._fileService = fileService;
        this.soundAnnounce = soundAnnounce;
        this.chatAnnounce = chatAnnounce;
        console.log("AnnounceService: soundAnnounce = " + soundAnnounce + ", chatAnnounce = " + chatAnnounce);
    }
    announce(type) {
        return __awaiter(this, void 0, void 0, function* () {
            if (this.soundAnnounce)
                Sound.play(this._fileService.getSoundUrl(type));
            if (this.chatAnnounce)
                keySender.sendKey(consts_1.kAnnounceKeyboardKey[type]);
        });
    }
}
exports.AnnounceService = AnnounceService;
