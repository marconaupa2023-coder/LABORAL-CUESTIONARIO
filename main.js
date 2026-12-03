const { app, BrowserWindow } = require('electron');
app.whenReady().then(() => {
  const w = new BrowserWindow({ width: 960, height: 800, autoHideMenuBar: true, title: 'Banco Derecho Laboral' });
  w.loadFile('index.html');
});
app.on('window-all-closed', () => app.quit());
