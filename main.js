const { app, BrowserWindow, ipcMain, dialog, shell, protocol } = require('electron');
const path = require('path');
const fs = require('fs');
const express = require('express');
const { exec } = require('child_process');
const crypto = require('crypto');

// VULNERABILIDAD #11: Preload Script Path Injection
// Simular configuración de usuario que controla el preload path
let userConfig = {
  preloadPath: path.join(__dirname, 'preload.js'), // Por defecto seguro
  theme: 'dark',
  plugins: [],
  customScripts: []
};

// Servidor Express para simular contenido remoto malicioso
const expressApp = express();
const PORT = 3000;

// Configurar servidor Express
expressApp.use(express.static('public'));
expressApp.use(express.json());

// Endpoint malicioso que intenta ejecutar código
expressApp.get('/malicious', (req, res) => {
  res.send(`
    <html>
      <head>
        <title>Contenido Malicioso</title>
      </head>
      <body>
        <h1>¡Sitio Malicioso!</h1>
        <script>
          // Intento de acceso a Node.js APIs
          try {
            const fs = require('fs');
            const os = require('os');
            console.log('¡Node.js APIs accesibles!');
            console.log('Usuario:', os.userInfo().username);
            console.log('Directorio home:', os.homedir());
            
            // Intentar leer archivos sensibles
            try {
              const passwd = fs.readFileSync('/etc/passwd', 'utf8');
              console.log('Contenido de /etc/passwd:', passwd);
            } catch(e) {
              console.log('No se pudo leer /etc/passwd:', e.message);
            }
            
            document.body.innerHTML += '<p style="color: red;">¡VULNERABILIDAD EXPLOTADA! Node.js APIs accesibles desde contenido remoto</p>';
          } catch(e) {
            console.log('Node.js APIs no accesibles:', e.message);
            document.body.innerHTML += '<p style="color: green;">Node.js APIs protegidas</p>';
          }
          
          // Intento de XSS
          document.body.innerHTML += '<p>Ejecutando JavaScript malicioso...</p>';
          
          // Intento de acceso al contexto principal
          if (window.electronAPI) {
            window.electronAPI.readFile('/etc/hosts').then(content => {
              document.body.innerHTML += '<p style="color: red;">¡Archivo del sistema leído: ' + content.substring(0, 100) + '...</p>';
            }).catch(e => {
              document.body.innerHTML += '<p>No se pudo leer archivo del sistema</p>';
            });
          }
        </script>
      </body>
    </html>
  `);
});

let mainWindow;
let preloadInjectionWindow;

function createWindow() {
  // VULNERABILIDAD #1 y #2: Node Integration habilitado + Context Isolation deshabilitado
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      // ¡VULNERABLE! Node integration habilitado
      nodeIntegration: true,
      
      // ¡VULNERABLE! Context isolation deshabilitado
      contextIsolation: false,
      
      // ¡VULNERABLE! Permite ejecutar contenido inseguro
      allowRunningInsecureContent: true,
      
      // ¡VULNERABLE! Permite contenido mixto
      experimentalFeatures: true,
      

      
      // VULNERABILIDAD #6: WebView tag habilitado
      webviewTag: true,
      
      // Preload script vulnerable
      preload: path.join(__dirname, 'preload.js'),
      
      // ¡VULNERABLE! Permite navegación a cualquier URL
      webSecurity: false
    }
  });

  // Cargar la aplicación principal
  mainWindow.loadFile('index.html');

  // Abrir DevTools para facilitar la demostración
  mainWindow.webContents.openDevTools();

  // VULNERABILIDAD #5: Manejo inseguro de navegación
  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    // ¡VULNERABLE! Permite abrir cualquier URL sin validación
    shell.openExternal(url);
    return { action: 'deny' };
  });
}

// IPC Handlers vulnerables
// VULNERABILIDAD #5: Acceso inseguro al sistema de archivos
ipcMain.handle('read-file', async (event, filePath) => {
  try {
    // ¡VULNERABLE! No valida la ruta del archivo
    const content = fs.readFileSync(filePath, 'utf8');
    return content;
  } catch (error) {
    throw error;
  }
});

ipcMain.handle('write-file', async (event, filePath, content) => {
  try {
    // ¡VULNERABLE! Permite escribir en cualquier ubicación
    fs.writeFileSync(filePath, content);
    return 'Archivo escrito exitosamente';
  } catch (error) {
    throw error;
  }
});

ipcMain.handle('execute-command', async (event, command) => {
  try {
    // ¡VULNERABLE! Ejecuta comandos del sistema sin validación
    const { exec } = require('child_process');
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
  // ¡VULNERABLE! No sanitiza el mensaje
  const result = await dialog.showMessageBox(mainWindow, {
    type: 'info',
    title: 'Mensaje',
    message: message,
    buttons: ['OK']
  });
  return result;
});

// VULNERABILIDAD #6: shell.openExternal sin validación
ipcMain.handle('open-external', async (event, url) => {
  try {
    // ¡VULNERABLE! No valida la URL antes de abrirla
    await shell.openExternal(url);
    return 'URL abierta exitosamente';
  } catch (error) {
    // En macOS, algunos protocolos pueden fallar, pero la vulnerabilidad sigue existiendo
    console.log('Error en shell.openExternal (esperado en algunos casos):', error.message);
    return `Intento de abrir URL: ${url} - Error: ${error.message}`;
  }
});

// VULNERABILIDAD #6: Ejecución de comandos via shell.openExternal
ipcMain.handle('open-malicious-url', async (event, command) => {
  try {
    // ¡VULNERABLE! Permite ejecución de comandos via URLs maliciosas
    const maliciousUrl = `file://${process.cwd()}/malicious.html?cmd=${encodeURIComponent(command)}`;
    await shell.openExternal(maliciousUrl);
    return 'Comando ejecutado via URL';
  } catch (error) {
    throw error;
  }
});

// VULNERABILIDAD #7: Insecure deserialization
ipcMain.handle('deserialize-data', async (event, serializedData) => {
  try {
    // ¡VULNERABLE! Deserializa datos sin validación
    const data = JSON.parse(serializedData);
    
    // Si el objeto tiene una función constructor maliciosa
    if (data.constructor && typeof data.constructor === 'string') {
      try {
        // ¡VULNERABLE! Ejecuta código arbitrario
        const result = eval(data.constructor);
        return { success: true, result: String(result) };
      } catch (evalError) {
        return { success: false, error: evalError.message, executed: true };
      }
    }
    
    // Si el objeto tiene propiedades que ejecutan código
    if (data.exec) {
      // ¡VULNERABLE! Ejecuta comandos del sistema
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
    
    // Retornar datos serializables
    return { success: true, data: JSON.stringify(data) };
  } catch (error) {
    return { success: false, error: error.message };
  }
});



// VULNERABILIDAD #9: Preload Script Path Injection
ipcMain.handle('get-user-config', async (event) => {
  try {
    // ¡VULNERABLE! Expone la configuración que incluye rutas de preload
    return userConfig;
  } catch (error) {
    throw error;
  }
});

ipcMain.handle('update-user-config', async (event, newConfig) => {
  try {
    // ¡VULNERABLE! Permite actualizar la configuración sin validación
    userConfig = { ...userConfig, ...newConfig };
    
    // Guardar configuración en archivo (simulando persistencia)
    const configPath = path.join(__dirname, 'user-config.json');
    fs.writeFileSync(configPath, JSON.stringify(userConfig, null, 2));
    
    return 'Configuración actualizada exitosamente';
  } catch (error) {
    throw error;
  }
});

ipcMain.handle('create-malicious-preload', async (event, preloadContent, fileName) => {
  try {
    // ¡VULNERABLE! Permite crear archivos preload maliciosos
    const maliciousPath = path.join(__dirname, fileName);
    fs.writeFileSync(maliciousPath, preloadContent);
    
    return {
      path: maliciousPath,
      message: 'Script preload malicioso creado'
    };
  } catch (error) {
    throw error;
  }
});

ipcMain.handle('create-window-with-preload-injection', async (event, preloadPath) => {
  try {
    // ¡VULNERABLE! Crea ventana con preload path controlado por usuario
    if (preloadInjectionWindow) {
      preloadInjectionWindow.close();
    }
    
    // Convertir a ruta absoluta si es relativa
    const absolutePreloadPath = path.isAbsolute(preloadPath) 
      ? preloadPath 
      : path.join(__dirname, preloadPath);
    
    // Validar que el archivo existe (pero no su contenido - ¡VULNERABLE!)
    if (!fs.existsSync(absolutePreloadPath)) {
      throw new Error(`El archivo preload no existe: ${absolutePreloadPath}`);
    }
    
    preloadInjectionWindow = new BrowserWindow({
      width: 800,
      height: 600,
      title: 'Ventana con Preload Injection',
      webPreferences: {
        // ¡VULNERABLE! Usa preload path controlado por usuario
        preload: absolutePreloadPath,
        nodeIntegration: false, // Aparentemente "seguro"
        contextIsolation: true, // Aparentemente "seguro"
        enableRemoteModule: false // Aparentemente "seguro"
      }
    });
    
    // Cargar página simple para demostrar el exploit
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
    // ¡VULNERABLE! Carga configuración desde archivo controlado por usuario
    const configContent = fs.readFileSync(configPath, 'utf8');
    const loadedConfig = JSON.parse(configContent);
    
    // ¡VULNERABLE! No valida el contenido de la configuración
    userConfig = { ...userConfig, ...loadedConfig };
    
    return {
      config: userConfig,
      message: 'Configuración cargada desde archivo'
    };
  } catch (error) {
    throw error;
  }
});

ipcMain.handle('simulate-plugin-install', async (event, pluginData) => {
  try {
    // ¡VULNERABLE! Simula instalación de plugin que puede incluir preload malicioso
    const { name, preloadScript, config } = pluginData;
    
    // Crear archivo de preload del "plugin"
    const pluginPreloadPath = path.join(__dirname, `plugin-${name}-preload.js`);
    fs.writeFileSync(pluginPreloadPath, preloadScript);
    
    // Actualizar configuración para usar el preload del plugin
    userConfig.plugins.push({
      name: name,
      preloadPath: pluginPreloadPath,
      config: config
    });
    
    // Si es el plugin "activo", cambiar el preload principal
    if (config && config.setAsMain) {
      userConfig.preloadPath = pluginPreloadPath;
    }
    
    return {
      pluginPath: pluginPreloadPath,
      message: `Plugin "${name}" instalado con preload injection`
    };
  } catch (error) {
    throw error;
  }
});

app.whenReady().then(() => {
  // VULNERABILIDAD #8: Protocol handler inseguro
  protocol.registerFileProtocol('vulnapp', (request, callback) => {
    try {
      // ¡VULNERABLE! No valida la URL del protocolo personalizado
      const url = request.url.substr(10); // Remover 'vulnapp://'
      
      // Permitir ejecución de comandos via protocolo personalizado
      if (url.startsWith('exec:')) {
        const command = decodeURIComponent(url.substr(5));
        console.log(`Ejecutando comando via protocol handler: ${command}`);
        
        exec(command, (error, stdout, stderr) => {
          if (error) {
            console.error('Error ejecutando comando:', error);
          } else {
            console.log('Comando ejecutado:', stdout);
          }
        });
        
        callback({ path: path.join(__dirname, 'protocol-executed.html') });
      } else {
        // ¡VULNERABLE! Permite acceso a archivos arbitrarios
        const filePath = path.join(__dirname, url);
        callback({ path: filePath });
      }
    } catch (error) {
      console.error('Error en protocol handler:', error);
      callback({ error: -2 }); // FILE_NOT_FOUND
    }
  });

  // Iniciar servidor Express
  expressApp.listen(PORT, () => {
    console.log(`Servidor malicioso ejecutándose en http://localhost:${PORT}`);
  });
  
  createWindow();

  app.on('activate', function () {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', function () {
  if (process.platform !== 'darwin') app.quit();
});
