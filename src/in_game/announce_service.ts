import * as Sound from 'sound-play';
import { kAnnounceKeyboardKey, kAnnounceText, kAnnounceType } from '../core/consts';

import * as keySender from 'node-key-sender';
import { FileService } from './file_service';

export class AnnounceService {
    private _fileService: FileService;
    public soundAnnounce: boolean;
    public chatAnnounce: boolean;

    constructor(
        fileService: FileService,
        soundAnnounce: boolean = true,
        chatAnnounce: boolean = false,
    ) {
        this._fileService = fileService;
        this.soundAnnounce = soundAnnounce;
        this.chatAnnounce = chatAnnounce;
        console.log("AnnounceService: soundAnnounce = " + soundAnnounce + ", chatAnnounce = " + chatAnnounce);
    }

    async announce(type: string) {
        if (this.soundAnnounce)
            Sound.play(this._fileService.getSoundUrl(type));

        if (this.chatAnnounce)
            keySender.sendKey(kAnnounceKeyboardKey[type]);
    }
}