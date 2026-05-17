const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const fs = require('fs');
const os = require('os');

const isDev = process.env.NODE_ENV === 'development';
const DATA_DIR = path.join(app.getPath('userData'), 'sibi-data');

function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
    const defaults = path.join(__dirname, '..', 'data');
    if (fs.existsSync(defaults)) {
      fs.readdirSync(defaults).forEach((file) => {
        fs.copyFileSync(path.join(defaults, file), path.join(DATA_DIR, file));
      });
    }
  }
}

function readJson(filename, fallback = {}) {
  ensureDataDir();
  const filePath = path.join(DATA_DIR, filename);
  try {
    if (fs.existsSync(filePath)) {
      return JSON.parse(fs.readFileSync(filePath, 'utf8'));
    }
  } catch {
    /* use fallback */
  }
  return fallback;
}

function writeJson(filename, data) {
  ensureDataDir();
  const filePath = path.join(DATA_DIR, filename);
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
  return data;
}

let mainWindow = null;
let prevCpuTimes = null;

function getCpuUsage() {
  const cpus = os.cpus();
  let idle = 0;
  let total = 0;
  cpus.forEach((cpu) => {
    const times = cpu.times;
    idle += times.idle;
    total += times.user + times.nice + times.sys + times.idle + times.irq;
  });
  if (!prevCpuTimes) {
    prevCpuTimes = { idle, total };
    return 0;
  }
  const idleDiff = idle - prevCpuTimes.idle;
  const totalDiff = total - prevCpuTimes.total;
  prevCpuTimes = { idle, total };
  if (totalDiff === 0) return 0;
  return Math.round((1 - idleDiff / totalDiff) * 100);
}

function getSystemStats() {
  const totalMem = os.totalmem();
  const freeMem = os.freemem();
  const usedMem = totalMem - freeMem;
  const nets = os.networkInterfaces();
  let online = false;
  Object.values(nets).forEach((ifaces) => {
    ifaces?.forEach((iface) => {
      if (!iface.internal && iface.family === 'IPv4') online = true;
    });
  });
  return {
    cpu: getCpuUsage(),
    ram: Math.round((usedMem / totalMem) * 100),
    ramUsed: Math.round(usedMem / 1024 / 1024 / 1024 * 10) / 10,
    ramTotal: Math.round(totalMem / 1024 / 1024 / 1024 * 10) / 10,
    platform: os.platform(),
    hostname: os.hostname(),
    network: online ? 'ONLINE' : 'OFFLINE',
    uptime: Math.floor(os.uptime()),
  };
}

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1400,
    height: 900,
    minWidth: 1200,
    minHeight: 800,
    backgroundColor: '#000000',
    frame: true,
    title: 'SIBI AI Companion',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
    },
  });

  if (isDev) {
    mainWindow.loadURL('http://localhost:5173');
    mainWindow.webContents.openDevTools({ mode: 'detach' });
  } else {
    mainWindow.loadFile(path.join(__dirname, '..', 'dist', 'index.html'));
  }

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

app.whenReady().then(() => {
  ensureDataDir();
  createWindow();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

ipcMain.handle('storage:read', (_, filename, fallback) => readJson(filename, fallback));
ipcMain.handle('storage:write', (_, filename, data) => writeJson(filename, data));
ipcMain.handle('system:stats', () => getSystemStats());
