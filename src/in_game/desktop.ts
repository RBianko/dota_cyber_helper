import { FileService } from "./file_service";

// The desktop window is the window displayed while game is not running.
// In our case, our desktop window has no logic - it only displays static data.
// Therefore, only the generic AppWindow class is called.

class DesktopWindow {
    private static _instance: DesktopWindow;

    private constructor() {
    }

    public static instance() {
        if (!this._instance) {
            this._instance = new DesktopWindow();
        }

        return this._instance;
    }

    public async run() {
        console.log('DesktopWindow.instance().run...');
    }
}

DesktopWindow.instance().run();