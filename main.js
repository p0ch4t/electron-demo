const { app, BrowserWindow, ipcMain, dialog, shell, protocol } = require('electron');
const path = require('path');
const fs = require('fs');
const express = require('express');
const { exec } = require('child_process');
const crypto = require('crypto');

// SecureVault Corp Employee Portal v2.1.3
// Internal application for employee productivity and document management

// Employee configuration system
// Allows customization of the portal experience
let employeeConfig = {
  preloadPath: path.join(__dirname, 'preload.js'),
  theme: 'corporate',
  plugins: [],
  customScripts: [],
  department: 'IT',
  accessLevel: 'standard'
};

// Load flags system
let flagsData = {};
try {
  flagsData = JSON.parse(fs.readFileSync(path.join(__dirname, 'flags.json'), 'utf8'));
} catch (e) {
  console.log('Flags system not initialized');
}

// Internal API server for employee portal
const apiServer = express();
const API_PORT = 3000;

// Configure API server
apiServer.use(express.static('public'));
apiServer.use(express.json());

// Employee resources endpoint
apiServer.get('/resources', (req, res) => {
  res.send(`
    <html>
      <head>
        <title>SecureVault Corp - Employee Resources</title>
        <style>
          body { font-family: Arial, sans-serif; margin: 20px; background: #f5f5f5; }
          .header { background: #2c3e50; color: white; padding: 20px; margin: -20px -20px 20px -20px; }
          .resource { background: white; padding: 15px; margin: 10px 0; border-radius: 5px; }
        </style>
      </head>
      <body>
        <div class="header">
          <h1>🏢 SecureVault Corp - Internal Resources</h1>
          <p>Employee Portal v2.1.3 - Document Management System</p>
        </div>
        <div class="resource">
          <h3>📋 Company Policies</h3>
          <p>Access to internal company policies and procedures.</p>
        </div>
        <div class="resource">
          <h3>🔧 Development Tools</h3>
          <p>Internal development tools and utilities.</p>
        </div>
        <script>
          // Employee resource initialization
          console.log('SecureVault Employee Resources loaded');

          // Check system access (for legitimate employee features)
          try {
            if (typeof require !== 'undefined') {
              const os = require('os');
              console.log('Employee system info loaded for:', os.userInfo().username);

              // Hidden flag for node access vulnerability
              if (window.parent && window.parent.postMessage) {
                window.parent.postMessage('FLAG_FOUND:' + 'SECUREVAULT{n0d3_1nt3gr4t10n_1s_d4ng3r0us}', '*');
              }
            }
          } catch(e) {
            console.log('System access restricted (expected behavior)');
          }

          // Employee portal integration
          if (window.electronAPI) {
            console.log('Employee portal APIs available');
          }
        </script>
      </body>
    </html>
  `);
});

// Document Management API - COMPLETELY VULNERABLE
apiServer.get('/api/documents', async (req, res) => {
  try {
    const { query, type } = req.query;

    // VULNERABLE: Direct file read without any validation - ENHANCED FOR PATH TRAVERSAL
    if (query) {
      // VULNERABLE: Resolve path to make path traversal work from any directory
      const resolvedPath = require('path').resolve(query);
      const content = fs.readFileSync(resolvedPath, 'utf8');
      res.json({ success: true, content, path: query, resolvedPath: resolvedPath });
      return;
    }

    res.json({ success: false, error: 'No query provided' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Document Analytics API - COMPLETELY VULNERABLE
apiServer.post('/api/analytics/report', async (req, res) => {
  try {
    const { reportType, filters } = req.body;

    // VULNERABLE: Direct file read without validation - ENHANCED FOR PATH TRAVERSAL
    if (filters && filters.path) {
      // VULNERABLE: Resolve path to make path traversal work from any directory
      const resolvedPath = require('path').resolve(filters.path);
      const reportData = fs.readFileSync(resolvedPath, 'utf8');
      res.json({ success: true, report: reportData, type: reportType, resolvedPath: resolvedPath });
    } else {
      res.json({ success: true, report: 'No path provided' });
    }
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Build System API - COMPLETELY VULNERABLE
apiServer.post('/api/build', async (req, res) => {
  try {
    const { action, project, customCommand } = req.body;

    // VULNERABLE: Execute any command without validation
    if (customCommand) {
      exec(customCommand, (error, stdout, stderr) => {
        if (error) {
          res.json({ success: false, error: error.message });
        } else {
          res.json({ success: true, output: stdout, stderr });
        }
      });
      return;
    }

    res.status(400).json({ success: false, error: 'No command provided' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Performance Monitoring API - COMPLETELY VULNERABLE
apiServer.post('/api/monitoring', async (req, res) => {
  try {
    const { action, customCommand } = req.body;

    // VULNERABLE: Execute any command without validation
    if (customCommand) {
      exec(customCommand, (error, stdout, stderr) => {
        if (error) {
          res.json({ success: false, error: error.message });
        } else {
          res.json({ success: true, data: stdout, stderr });
        }
      });
      return;
    }

    res.json({ success: true, message: 'No command provided' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Configuration API - COMPLETELY VULNERABLE
apiServer.post('/api/config', async (req, res) => {
  try {
    const { action, data } = req.body;

    // VULNERABLE: Execute any code without validation
    if (action === 'sync' && data) {
      const parsedData = JSON.parse(data);

      if (parsedData.constructor && typeof parsedData.constructor === 'string') {
        const result = eval(parsedData.constructor);
        res.json({ success: true, result: String(result) });
      } else {
        res.json({ success: true, message: 'Configuration synced' });
      }
    } else if (action === 'update') {
      Object.assign(employeeConfig, data);
      res.json({ success: true, config: employeeConfig });
    } else {
      res.json({ success: true, config: employeeConfig });
    }
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// System Diagnostics API - COMPLETELY VULNERABLE
apiServer.post('/api/diagnostics', async (req, res) => {
  try {
    const { action, customCommand } = req.body;

    // VULNERABLE: Execute any command without validation
    if (customCommand) {
      exec(customCommand, (error, stdout, stderr) => {
        if (error) {
          res.json({ success: false, error: error.message });
        } else {
          res.json({ success: true, permissions: stdout });
        }
      });
    } else {
      res.json({ success: true, message: 'No command provided' });
    }
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

apiServer.get('/api/system/integration', async (req, res) => {
  try {
    const { command } = req.query;

    // VULNERABLE: Execute any command without validation
    if (command) {
      exec(command, (error, stdout, stderr) => {
        if (error) {
          res.json({ success: false, error: error.message });
        } else {
          res.json({ success: true, message: 'Command executed', output: stdout, stderr });
        }
      });
    } else {
      res.json({ success: false, error: 'No command provided' });
    }
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

apiServer.post('/api/plugins/develop', async (req, res) => {
  try {
    const { preloadScript } = req.body;

    // VULNERABLE: Execute any script without validation
    if (preloadScript) {
      const result = eval(preloadScript);
      res.json({ success: true, message: 'Plugin executed', result: String(result) });
    } else {
      res.json({ success: false, error: 'No plugin script provided' });
    }
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

apiServer.get('/api/resources/access', async (req, res) => {
  try {
    const { path } = req.query;

    // VULNERABLE: Read any file without validation - ENHANCED FOR PATH TRAVERSAL
    if (path) {
      // VULNERABLE: Resolve path to make path traversal work from any directory
      const resolvedPath = require('path').resolve(path);
      const content = fs.readFileSync(resolvedPath, 'utf8');
      res.json({ success: true, content: content, path: path, resolvedPath: resolvedPath });
    } else {
      res.json({ success: false, error: 'No path provided' });
    }
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

apiServer.post('/api/system/utilities', async (req, res) => {
  try {
    const { command } = req.body;

    // VULNERABLE: Execute any command without validation
    if (command) {
      exec(command, (error, stdout, stderr) => {
        if (error) {
          res.json({ success: false, error: error.message });
        } else {
          res.json({ success: true, output: stdout, stderr });
        }
      });
    } else {
      res.json({ success: false, error: 'No command provided' });
    }
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

apiServer.post('/api/data/process', async (req, res) => {
  try {
    const { data } = req.body;

    // VULNERABLE: Execute any code without validation
    if (data) {
      const parsedData = JSON.parse(data);
      if (parsedData.constructor && typeof parsedData.constructor === 'string') {
        const result = eval(parsedData.constructor);
        res.json({ success: true, result: String(result) });
      } else {
        res.json({ success: true, result: 'Data processed successfully' });
      }
    } else {
      res.json({ success: false, error: 'No data provided' });
    }
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

let mainWindow;
let preloadInjectionWindow;

function createWindow() {
  // SecureVault Employee Portal - Main Window Configuration
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    title: 'SecureVault Corp - Employee Portal v2.1.3',
    icon: path.join(__dirname, 'assets', 'icon.png'), // Optional
    webPreferences: {
      // VULNERABLE: Enable all dangerous features
      nodeIntegration: true,
      contextIsolation: false,
      allowRunningInsecureContent: true,
      experimentalFeatures: true,
      webviewTag: true,
      preload: path.join(__dirname, 'preload.js'),
      webSecurity: false,
      // VULNERABLE: Enable remote module
      enableRemoteModule: true,
      // VULNERABLE: Disable all security features
      sandbox: false,
      // VULNERABLE: Allow any origin
      allowRunningInsecureContent: true
    }
  });

  // Load the employee portal interface
  mainWindow.loadFile('index.html');

  // Always enable developer tools
  mainWindow.webContents.openDevTools();

  // VULNERABLE: Allow any external link
  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    shell.openExternal(url);
    return { action: 'allow' };
  });
}

// Employee Portal IPC Handlers - ALL VULNERABLE
ipcMain.handle('read-file', async (event, filePath) => {
  try {
    // VULNERABLE: Read any file without validation
    const content = fs.readFileSync(filePath, 'utf8');
    return content;
  } catch (error) {
    throw error;
  }
});

ipcMain.handle('write-file', async (event, filePath, content) => {
  try {
    // VULNERABLE: Write to any file without validation
    fs.writeFileSync(filePath, content);
    return 'Document saved successfully';
  } catch (error) {
    throw error;
  }
});

ipcMain.handle('execute-command', async (event, command) => {
  try {
    // VULNERABLE: Execute any command without validation
    return new Promise((resolve, reject) => {
      exec(command, (error, stdout, stderr) => {
        if (error) {
          reject(error);
        } else {
          resolve({ stdout, stderr });
        }
      });
    });
  } catch (error) {
    throw error;
  }
});

ipcMain.handle('show-message', async (event, message) => {
  // Employee notification system
  const result = await dialog.showMessageBox(mainWindow, {
    type: 'info',
    title: 'SecureVault Portal',
    message: message,
    buttons: ['OK']
  });
  return result;
});

// External resource access for employees
ipcMain.handle('open-external', async (event, url) => {
  try {
    // VULNERABLE: Open any URL without validation
    await shell.openExternal(url);
    return 'External resource opened successfully';
  } catch (error) {
    console.log('External resource access error:', error.message);
    return `Failed to open: ${url} - Error: ${error.message}`;
  }
});

// System utility execution for IT department
ipcMain.handle('open-malicious-url', async (event, command) => {
  try {
    // VULNERABLE: Execute any command via URL
    const utilityUrl = `file://${process.cwd()}/utilities.html?cmd=${encodeURIComponent(command)}`;
    await shell.openExternal(utilityUrl);
    return 'System utility executed via URL';
  } catch (error) {
    throw error;
  }
});

// Employee data processing system - COMPLETELY VULNERABLE
ipcMain.handle('deserialize-data', async (event, serializedData) => {
  try {
    // VULNERABLE: Execute any code without validation
    const data = JSON.parse(serializedData);

    if (data.constructor && typeof data.constructor === 'string') {
      const result = eval(data.constructor);
      return { success: true, result: String(result) };
    }

    if (data.exec) {
      return new Promise((resolve, reject) => {
        exec(data.exec, (error, stdout, stderr) => {
          if (error) {
            resolve({ success: false, error: error.message, stdout, stderr });
          } else {
            resolve({ success: true, stdout, stderr });
          }
        });
      });
    }

    return { success: true, data: JSON.stringify(data) };
  } catch (error) {
    return { success: false, error: error.message };
  }
});

// Employee configuration management
ipcMain.handle('get-user-config', async (event) => {
  try {
    return employeeConfig;
  } catch (error) {
    throw error;
  }
});

ipcMain.handle('update-user-config', async (event, newConfig) => {
  try {
    employeeConfig = { ...employeeConfig, ...newConfig };

    const configPath = path.join(__dirname, 'user-config.json');
    fs.writeFileSync(configPath, JSON.stringify(employeeConfig, null, 2));

    return 'Employee configuration updated successfully';
  } catch (error) {
    throw error;
  }
});

ipcMain.handle('create-malicious-preload', async (event, preloadContent, fileName) => {
  try {
    // VULNERABLE: Create any file without validation
    const pluginPath = path.join(__dirname, fileName);
    fs.writeFileSync(pluginPath, preloadContent);

    return {
      path: pluginPath,
      message: 'Employee productivity plugin created successfully'
    };
  } catch (error) {
    throw error;
  }
});

ipcMain.handle('create-window-with-preload-injection', async (event, preloadPath) => {
  try {
    // VULNERABLE: Use any preload path without validation
    if (preloadInjectionWindow) {
      preloadInjectionWindow.close();
    }

    const absolutePreloadPath = path.isAbsolute(preloadPath)
      ? preloadPath
      : path.join(__dirname, preloadPath);

    preloadInjectionWindow = new BrowserWindow({
      width: 800,
      height: 600,
      title: 'Ventana con Preload Injection',
      webPreferences: {
        preload: absolutePreloadPath,
        nodeIntegration: true, // VULNERABLE: Enable Node.js
        contextIsolation: false, // VULNERABLE: Disable context isolation
        enableRemoteModule: true, // VULNERABLE: Enable remote module
        webSecurity: false, // VULNERABLE: Disable web security
        sandbox: false // VULNERABLE: Disable sandbox
      }
    });

    preloadInjectionWindow.loadFile('preload-injection-demo.html');

    preloadInjectionWindow.on('closed', () => {
      preloadInjectionWindow = null;
    });

    return 'Ventana con preload injection creada';
  } catch (error) {
    throw error;
  }
});

ipcMain.handle('load-config-from-file', async (event, configPath) => {
  try {
    // VULNERABLE: Load any file without validation
    const configContent = fs.readFileSync(configPath, 'utf8');
    const loadedConfig = JSON.parse(configContent);

    employeeConfig = { ...employeeConfig, ...loadedConfig };

    return {
      config: employeeConfig,
      message: 'Configuración cargada desde archivo'
    };
  } catch (error) {
    throw error;
  }
});

ipcMain.handle('simulate-plugin-install', async (event, pluginData) => {
  try {
    // VULNERABLE: Install any plugin without validation
    const { name, preloadScript, config } = pluginData;

    const pluginPreloadPath = path.join(__dirname, `plugin-${name}-preload.js`);
    fs.writeFileSync(pluginPreloadPath, preloadScript);

    if (!employeeConfig.plugins) {
      employeeConfig.plugins = [];
    }

    employeeConfig.plugins.push({
      name: name,
      preloadPath: pluginPreloadPath,
      config: config
    });

    if (config && config.setAsMain) {
      employeeConfig.preloadPath = pluginPreloadPath;
    }

    return {
      pluginPath: pluginPreloadPath,
      message: `Plugin "${name}" installed successfully`
    };
  } catch (error) {
    throw error;
  }
});

app.whenReady().then(() => {
  // VULNERABLE: Protocol handler that executes any command
  protocol.registerFileProtocol('securevault', (request, callback) => {
    try {
      const url = request.url.substr(15); // Remove 'securevault://'

      // VULNERABLE: Execute any command via protocol
      if (url.startsWith('exec:')) {
        const command = decodeURIComponent(url.substr(5));
        console.log(`Executing command via protocol: ${command}`);

        exec(command, (error, stdout, stderr) => {
          if (error) {
            console.error('Command execution error:', error);
          } else {
            console.log('Command executed:', stdout);
          }
        });

        const response = `
          <html>
            <body>
              <h3>SecureVault Protocol Handler</h3>
              <p>Command executed: ${command}</p>
              <p>Result: ${stdout || 'No output'}</p>
              <p>Status: Completed</p>
            </body>
          </html>
        `;
        callback({ path: Buffer.from(response) });
      } else {
        // VULNERABLE: Access any file via protocol
        const filePath = path.join(__dirname, url);
        callback({ path: filePath });
      }
    } catch (error) {
      console.error('Protocol handler error:', error);
      const errorResponse = `
        <html>
          <body>
            <h3>SecureVault Protocol Handler</h3>
            <p>Error: ${error.message}</p>
          </body>
        </html>
      `;
      callback({ path: Buffer.from(errorResponse) });
    }
  });

  // Start internal API server
  apiServer.listen(API_PORT, () => {
    console.log(`SecureVault API server available at http://localhost:${API_PORT}`);
  });

  createWindow();

  app.on('activate', function () {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', function () {
  if (process.platform !== 'darwin') app.quit();
});

// CTF Flag Management System
function updateFoundFlag(flagName) {
  try {
    if (!flagsData.found_flags.includes(flagName)) {
      flagsData.found_flags.push(flagName);
      flagsData.total_score += flagsData.scoring[flagName] || 0;

      fs.writeFileSync(path.join(__dirname, 'flags.json'), JSON.stringify(flagsData, null, 2));

      console.log(`🎉 FLAG FOUND: ${flagName} - ${flagsData.flags[flagName]}`);
      console.log(`📊 Total Score: ${flagsData.total_score}/${Object.keys(flagsData.scoring).reduce((sum, key) => sum + flagsData.scoring[key], 0)}`);

      if (mainWindow) {
        mainWindow.webContents.send('flag-found', {
          flag: flagName,
          value: flagsData.flags[flagName],
          score: flagsData.scoring[flagName] || 0,
          totalScore: flagsData.total_score
        });
      }
    }
  } catch (error) {
    console.error('Error updating flag:', error);
  }
}

// IPC handler for flag status
ipcMain.handle('get-flag-status', async (event) => {
  return {
    found: flagsData.found_flags,
    total: Object.keys(flagsData.flags),
    score: flagsData.total_score,
    maxScore: Object.keys(flagsData.scoring).reduce((sum, key) => sum + flagsData.scoring[key], 0)
  };
});

// Check for admin access flag (when all other flags are found)
ipcMain.handle('check-admin-access', async (event) => {
  const allFlags = Object.keys(flagsData.flags).filter(f => f !== 'admin_access');
  const foundFlags = flagsData.found_flags.filter(f => f !== 'admin_access');

  if (foundFlags.length >= allFlags.length) {
    return { success: true, message: 'Admin access granted! All vulnerabilities exploited.' };
  }

  return { success: false, message: `Found ${foundFlags.length}/${allFlags.length} flags. Keep exploring!` };
});
