const { app, BrowserWindow, ipcMain, dialog, shell } = require('electron');
const path = require('path');
const { spawn } = require('child_process');
let win, folder = null, busy = false;

app.whenReady().then(() => {
  win = new BrowserWindow({ width: 640, height: 640, autoHideMenuBar: true, backgroundColor: '#06141f',
    webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, nodeIntegration: false } });
  win.loadFile('index.html');
});

ipcMain.handle('choose', async () => {
  const r = await dialog.showOpenDialog(win, { properties: ['openDirectory'] });
  if (!r.canceled) folder = r.filePaths[0];
  return folder;
});

ipcMain.handle('build', (e, name, url) => new Promise(done => {
  if (busy) return done('Création déjà en cours.');
  if (!/^[A-Za-z0-9 _-]{1,40}$/.test(name)) return done('Nom : lettres sans accents, chiffres, espaces.');
  if (url && !/^https?:\/\//.test(url)) return done('L’adresse doit commencer par https://');
  if (!url && !folder) return done('Choisis un dossier ou écris une adresse.');
  busy = true;
  const out = path.join(app.getPath('desktop'), 'MesApplications', name);
  const child = spawn('node', ['build.js', name, out, url || '', url ? '' : folder], { cwd: __dirname });
  const log = d => win.webContents.send('log', String(d));
  child.stdout.on('data', log);
  child.stderr.on('data', log);
  child.on('error', () => { busy = false; done('Node.js est introuvable.'); });
  child.on('close', code => {
    busy = false;
    if (code === 0) shell.openPath(out);
    done(code === 0 ? 'Terminé : ton .exe est dans ' + out : 'Échec : lis le journal.');
  });
}));
app.on('window-all-closed', () => app.quit());
