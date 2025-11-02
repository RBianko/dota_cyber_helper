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
exports.FileService = void 0;
const consts_1 = require("../core/consts");
const api_keys_1 = require("../core/api_keys");
const ElevenLabs = require("elevenlabs-node");
const fs = require("fs");
class FileService {
    constructor() {
        this._soundSource = new Map();
    }
    static instance() {
        if (!this._instance) {
            this._instance = new FileService();
        }
        return this._instance;
    }
    run() {
        console.log("FileService: run");
        this._setDefaultSoundSources();
        this._createSoundSources();
        this._genTTS();
    }
    _setDefaultSoundSources() {
        Object.values(consts_1.kAnnounceType).map((type) => {
            this._soundSource[type] = __dirname + '\\tts\\' + type + '.mp3';
        });
    }
    _createSoundSources() {
        console.log("FileService: Creating sound sources");
    }
    _genTTS() {
        return __awaiter(this, void 0, void 0, function* () {
            this._voice = new ElevenLabs({
                apiKey: api_keys_1.AppApiKeys.elevenLabs,
                voiceId: "EXAVITQu4vr4xnSDxMaL",
            });
            console.log("FileService: Generate TTS files");
            Object.values(consts_1.kAnnounceType).forEach((type) => __awaiter(this, void 0, void 0, function* () {
                const path = this._soundSource[type];
                if (fs.existsSync(path))
                    return;
                console.log(`FileService: Generate TTS for: ${consts_1.kAnnounceText[type]}`);
                yield this._voice.textToSpeech({
                    fileName: path,
                    textInput: consts_1.kAnnounceText[type],
                    speakerBoost: true
                });
            }));
        });
    }
    getSoundUrl(type) {
        return this._soundSource[type];
    }
}
exports.FileService = FileService;
