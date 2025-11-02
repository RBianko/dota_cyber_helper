import { kAnnounceType, kAnnounceText } from "../core/consts";
import { AppApiKeys } from '../core/api_keys';
import * as ElevenLabs from 'elevenlabs-node';
import * as fs from 'fs';

export class FileService {
    static _instance: FileService;
    private _soundSource: Map<string, string> = new Map();
    private _voice: ElevenLabs;

    // private _fileReader: FileReader;

    constructor() {
        // this._soundSourcesElements = document.getElementById('sound-sources');
        // this._fileReader = new FileReader();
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

    private _setDefaultSoundSources() {
        Object.values(kAnnounceType).map((type) => {
            this._soundSource[type] = __dirname + '\\tts\\' + type + '.mp3';
        });
    }


    private _createSoundSources() {
        console.log("FileService: Creating sound sources");

        // Object.entries(kAnnounceType).map(([key, value]) => {
        //     const soundName: HTMLParagraphElement = document.createElement('p');
        //     soundName.textContent = value;
        //     const soundUploader: HTMLInputElement = document.createElement('input');
        //     soundUploader.id = `sound-upload-${value}`;
        //     soundUploader.type = 'file';
        //     soundUploader.accept = '.mp3,.opus,.ogg,.wav,.aac,.m4a,.m4b,.mp4,.webm';

        //     const soundPlayer: HTMLAudioElement = new Audio('sounds/' + value + '.mp3');
        //     soundPlayer.controls = true;
        //     soundPlayer.id = `sound-player-${value}`
        //     soundPlayer.autoplay = false;

        //     this._soundSourcesElements.appendChild(soundName);
        //     this._soundSourcesElements.appendChild(soundUploader);
        //     this._soundSourcesElements.appendChild(soundPlayer);

        //     soundUploader.onchange = event => {
        //         const [file] = soundUploader.files;
        //         if (!file) return;

        //         this._fileReader.onload = () => {
        //             const src = window.URL.createObjectURL(file);
        //             soundPlayer.src = src;
        //             this._soundSource[key] = src;
        //         }

        //         this._fileReader.readAsDataURL(file);
        //     }
        // });
    }

    private async _genTTS() {
        this._voice = new ElevenLabs(
            {
                apiKey: AppApiKeys.elevenLabs,
                voiceId: "EXAVITQu4vr4xnSDxMaL",             // A Voice ID from Elevenlabs
            }
        );

        console.log("FileService: Generate TTS files")
        Object.values(kAnnounceType).forEach(async (type) => {
            const path = this._soundSource[type]

            if (fs.existsSync(path)) return

            console.log(`FileService: Generate TTS for: ${kAnnounceText[type]}`);

            await this._voice.textToSpeech({
                fileName: path,                                 // The name of your audio file
                textInput: kAnnounceText[type],                      // The text you wish to convert to speech
                speakerBoost: true                               // The speaker boost for the converted speech
            });
        })
    }


    public getSoundUrl(type: string) {
        return this._soundSource[type];
    }
}