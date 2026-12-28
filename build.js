const fs = require('fs'), path = require('path'), os = require('os');
const builder = require('electron-builder');
const [name, out, url, folder] = process.argv.slice(2);

(async () => {
  if (folder && !fs.existsSync(path.join(folder, 'index.html'))) throw new Error('Il manque index.html dans le dossier.');
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'hud-'));
  if (folder) fs.cpSync(folder, path.join(tmp, 'site'), { recursive: true, filter: f => path.basename(f) !== 'node_modules' });
  const target = url ? `win.loadURL(${JSON.stringify(url)})` : "win.loadFile(path.join(__dirname, 'site', 'index.html'))";
  fs.writeFileSync(path.join(tmp, 'main.js'), `
const { app, BrowserWindow } = require('electron');
const path = require('path');
app.whenReady().then(() => {
  const win = new BrowserWindow({ width: 1200, height: 800, autoHideMenuBar: true,
    webPreferences: { nodeIntegration: false, contextIsolation: true, sandbox: true } });
  ${target};
});
app.on('window-all-closed', () => app.quit());
`);
  fs.writeFileSync(path.join(tmp, 'package.json'), JSON.stringify({ name: 'mon-app', version: '1.0.0', main: 'main.js', author: 'Moi', description: name }));
  await builder.build({
    projectDir: tmp,
    targets: builder.Platform.WINDOWS.createTarget('portable'),
    config: { productName: name, electronVersion: require('electron/package.json').version,
      directories: { output: out }, files: ['**/*'], npmRebuild: false }
  });
  fs.rmSync(tmp, { recursive: true, force: true });
})().catch(e => { console.error(e.message); process.exit(1); });
