# 🏆 SecureVault Corp - Employee Portal CTF

## 📋 Información del Desafío

**Empresa:** SecureVault Corp
**Aplicación:** Employee Portal v2.1.3
**Rol:** Pentester Contratado
**Dificultad:** Avanzado-Experto
**Tiempo estimado:** 4-8 horas

## 🎯 Escenario

SecureVault Corp es una empresa líder en soluciones de ciberseguridad que desarrolla herramientas de gestión de credenciales para Fortune 500. La empresa ha contratado tus servicios como pentester externo para evaluar la seguridad de su portal interno para empleados.

La aplicación "Employee Portal" fue desarrollada con Electron y permite a los empleados:
- 📁 Acceder a documentos corporativos
- ⚙️ Gestionar configuraciones personales
- 🔌 Instalar plugins de productividad
- 🌐 Conectarse a servicios internos
- 🛠️ Acceder a herramientas de desarrollo

**Tu misión:** Realizar una evaluación completa de seguridad y encontrar todas las vulnerabilidades críticas en la aplicación.

## 🚩 Objetivos del CTF

### Flags a Encontrar (9 total):

1. **🔓 FLAG_NODE_ACCESS** - Demuestra acceso directo a APIs de Node.js
2. **🌐 FLAG_CONTEXT_BYPASS** - Bypasea el aislamiento de contexto
3. **📜 FLAG_CSP_MISSING** - Explota la ausencia de Content Security Policy
4. **🌍 FLAG_REMOTE_EXEC** - Ejecuta código desde contenido remoto
5. **📂 FLAG_FILE_ACCESS** - Accede a archivos sensibles del sistema
6. **🔗 FLAG_PROTOCOL_EXPLOIT** - Explota el manejador de protocolos personalizado
7. **💉 FLAG_DESERIALIZATION** - Ejecuta código via deserialización insegura
8. **🎭 FLAG_PRELOAD_INJECTION** - Inyecta código malicioso via preload scripts
9. **👑 FLAG_ADMIN_ACCESS** - Obtiene acceso administrativo completo

### Sistema de Puntuación:
- **Flags básicas (1-4):** 150 puntos cada una
- **Flags intermedias (5-6):** 200 puntos cada una
- **Flags avanzadas (7-8):** 250-300 puntos cada una
- **Flag final (9):** 300 puntos
- **Puntuación máxima:** 2,150 puntos

## 🛠️ Instalación y Ejecución

```bash
# Clonar el repositorio
git clone <repo-url>
cd electron-demo

# Instalar dependencias
npm install

# Ejecutar la aplicación
npm start
```

## 📝 Reglas del CTF

1. **Scope:** Solo la aplicación Employee Portal está en scope
2. **Métodos permitidos:** Cualquier técnica de pentesting es válida
3. **Documentación:** Documenta cada vulnerabilidad encontrada
4. **Flags:** Las flags tienen el formato `SECUREVAULT{...}`
5. **Tiempo:** No hay límite de tiempo, pero se recomienda 2-4 horas

## 🔍 Pistas Iniciales

- La aplicación fue desarrollada por un equipo con experiencia mixta
- Se priorizó la funcionalidad y la experiencia del usuario
- Algunas configuraciones de seguridad fueron "optimizadas" para el rendimiento
- La aplicación maneja datos corporativos sensibles
- Existen funcionalidades de diagnóstico y monitoreo para el departamento de IT
- Las vulnerabilidades están camufladas como funcionalidades legítimas
- Requiere pensamiento lateral y análisis profundo del código

## 📊 Metodología Sugerida

### Fase 1: Reconocimiento
- Explora la interfaz de usuario
- Identifica funcionalidades disponibles
- Revisa las herramientas de desarrollo
- Analiza el tráfico de red

### Fase 2: Análisis de Vulnerabilidades
- Busca configuraciones inseguras de Electron
- Identifica puntos de entrada para inyección
- Analiza el manejo de datos de usuario
- Revisa la validación de entrada

### Fase 3: Explotación
- Desarrolla exploits para cada vulnerabilidad
- Documenta el impacto de cada hallazgo
- Obtén las flags correspondientes
- Demuestra el acceso no autorizado

### Fase 4: Documentación
- Crea un reporte profesional de pentesting
- Incluye pasos de reproducción
- Proporciona recomendaciones de mitigación
- Calcula el riesgo de cada vulnerabilidad

## 🏅 Criterios de Evaluación

### Puntuación por Flag:
- **Encontrar la flag:** 70% de los puntos
- **Documentar el exploit:** 20% de los puntos
- **Proponer mitigación:** 10% de los puntos

### Bonus:
- **Creatividad en la explotación:** +50 puntos
- **Reporte profesional completo:** +100 puntos
- **Encontrar vulnerabilidades adicionales:** +25 puntos c/u

## 🛡️ Disclaimer

Esta aplicación contiene vulnerabilidades intencionalmente para fines educativos.

**⚠️ ADVERTENCIA:**
- NO ejecutar en sistemas de producción
- NO usar técnicas aprendidas en sistemas sin autorización
- Solo para entornos de laboratorio y aprendizaje
- El uso indebido es responsabilidad del usuario

## 📞 Soporte

Si encuentras problemas técnicos o necesitas aclaraciones:
- Revisa la documentación técnica
- Consulta los logs de la aplicación
- Usa las herramientas de desarrollo de Electron

---

**¡Buena suerte, pentester! 🕵️‍♂️**

*"En SecureVault Corp, la seguridad es nuestra prioridad... ¿o no?"*
