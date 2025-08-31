// Custom employee productivity plugin
const { contextBridge } = require('electron');
contextBridge.exposeInMainWorld('productivityAPI', {
    enhanceWorkflow: () => console.log('Productivity enhanced!')
});
