const { app, BrowserWindow } = require("electron");
function createWindow() {
    const win = new BrowserWindow({
        width: 210,
        height: 200,
        frame: false,
        transparent: true,
        webPreferences: {
            nodeIntegration: true,
        },
    });
    win.setAlwaysOnTop(true, "screen-saver");
    function loadWindow() {
        setTimeout(() => {
            win.loadURL("http://localhost:3000").catch(loadWindow);
        }, 3000);
    }
    loadWindow();
    win.setPosition(0, 155);
}
app.whenReady().then(createWindow);
app.on("window-all-closed", () => {
    if (process.platform !== "darwin") {
        app.quit();
    }
});
app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) {
        createWindow();
    }
});
