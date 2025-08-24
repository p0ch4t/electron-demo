const { contextBridge, ipcRenderer } = require('electron');
const fs = require('fs');
const os = require('os');
const { exec } = require('child_process');

// VULNERABILIDAD #2: Context Isolation deshabilitado permite acceso directo a Node.js
// Como contextIsolation está deshabilitado, podemos exponer APIs directamente al contexto global

// ¡VULNERABLE! Expone APIs de Node.js directamente
window.nodeAPI = {
  fs: fs,
  os: os,
  exec: exec,
  require: require
};

// ¡VULNERABLE! Expone funciones peligrosas sin validación
window.electronAPI = {
  readFile: (filePath) => ipcRenderer.invoke('read-file', filePath),
  writeFile: (filePath, content) => ipcRenderer.invoke('write-file', filePath, content),
  executeCommand: (command) => ipcRenderer.invoke('execute-command', command),
  showMessage: (message) => ipcRenderer.invoke('show-message', message),
  
  // VULNERABILIDAD #6: shell.openExternal sin validación
  openExternal: (url) => ipcRenderer.invoke('open-external', url),
  openMaliciousUrl: (command) => ipcRenderer.invoke('open-malicious-url', command),
  
  // VULNERABILIDAD #7: Insecure deserialization
  deserializeData: (serializedData) => ipcRenderer.invoke('deserialize-data', serializedData),
  
  // VULNERABILIDAD #9: Preload Script Path Injection
  getUserConfig: () => ipcRenderer.invoke('get-user-config'),
  updateUserConfig: (newConfig) => ipcRenderer.invoke('update-user-config', newConfig),
  createMaliciousPreload: (content, fileName) => ipcRenderer.invoke('create-malicious-preload', content, fileName),
  createWindowWithPreloadInjection: (preloadPath) => ipcRenderer.invoke('create-window-with-preload-injection', preloadPath),
  loadConfigFromFile: (configPath) => ipcRenderer.invoke('load-config-from-file', configPath),
  simulatePluginInstall: (pluginData) => ipcRenderer.invoke('simulate-plugin-install', pluginData),
  
  // Funciones adicionales vulnerables
  getSystemInfo: () => {
    return {
      platform: os.platform(),
      arch: os.arch(),
      hostname: os.hostname(),
      userInfo: os.userInfo(),
      homedir: os.homedir(),
      tmpdir: os.tmpdir()
    };
  },
  
  listDirectory: (dirPath) => {
    try {
      return fs.readdirSync(dirPath);
    } catch (error) {
      throw error;
    }
  },
  
  deleteFile: (filePath) => {
    try {
      fs.unlinkSync(filePath);
      return 'Archivo eliminado';
    } catch (error) {
      throw error;
    }
  }
};

// ¡VULNERABLE! Permite acceso completo al proceso
window.processAPI = {
  exit: (code) => process.exit(code),
  cwd: () => process.cwd(),
  env: process.env,
  argv: process.argv,
  version: process.version,
  versions: process.versions
};



console.log('Preload script cargado - APIs vulnerables expuestas globalmente');
