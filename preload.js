const { contextBridge, ipcRenderer } = require('electron');
const fs = require('fs');
const os = require('os');
const { exec } = require('child_process');

// SecureVault Employee Portal - Preload Script
// Provides employee productivity APIs and system integration

// Employee system access APIs (for productivity tools)
window.employeeSystemAPI = {
  fs: fs,
  os: os,
  exec: exec,
  require: require
};

// Employee portal APIs for productivity and customization
window.employeePortalAPI = {
  readFile: (filePath) => ipcRenderer.invoke('read-file', filePath),
  writeFile: (filePath, content) => ipcRenderer.invoke('write-file', filePath, content),
  executeCommand: (command) => ipcRenderer.invoke('execute-command', command),
  showMessage: (message) => ipcRenderer.invoke('show-message', message),

  // External resource access for employee productivity
  openExternal: (url) => ipcRenderer.invoke('open-external', url),
  openMaliciousUrl: (command) => ipcRenderer.invoke('open-malicious-url', command),

  // Employee data processing and configuration
  deserializeData: (serializedData) => ipcRenderer.invoke('deserialize-data', serializedData),

  // Employee configuration management
  getUserConfig: () => ipcRenderer.invoke('get-user-config'),
  updateUserConfig: (newConfig) => ipcRenderer.invoke('update-user-config', newConfig),
  createMaliciousPreload: (content, fileName) => ipcRenderer.invoke('create-malicious-preload', content, fileName),
  createWindowWithPreloadInjection: (preloadPath) => ipcRenderer.invoke('create-window-with-preload-injection', preloadPath),
  loadConfigFromFile: (configPath) => ipcRenderer.invoke('load-config-from-file', configPath),
  simulatePluginInstall: (pluginData) => ipcRenderer.invoke('simulate-plugin-install', pluginData),

  // Employee system information and utilities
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
      return 'File deleted successfully';
    } catch (error) {
      throw error;
    }
  },

  // CTF flag management
  getFlagStatus: () => ipcRenderer.invoke('get-flag-status'),
  checkAdminAccess: () => ipcRenderer.invoke('check-admin-access')
};

// Employee process information for development tools
window.processAPI = {
  exit: (code) => process.exit(code),
  cwd: () => process.cwd(),
  env: process.env,
  argv: process.argv,
  version: process.version,
  versions: process.versions
};



console.log('SecureVault Employee Portal preload script loaded - Employee productivity APIs available');
