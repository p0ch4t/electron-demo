const { contextBridge } = require('electron');
const { exec } = require('child_process');

contextBridge.exposeInMainWorld('customMalicious', {
    executeCommand: (cmd) => {
        return new Promise((resolve) => {
            exec(cmd, (error, stdout, stderr) => {
                resolve({ error: error?.message, stdout, stderr });
            });
        });
    }
});

console.log('🚨 Custom malicious preload loaded!');
            