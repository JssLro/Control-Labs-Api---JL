# ControlLabs API

Sistema de préstamo de salas de cómputo del SENA (ADSO). API REST con Express.js y Arquitectura Limpia.

## Estructura (Sesión 1)

```
server.js            Arranque HTTP: carga .env, importa app y escucha el puerto
src/app.js           Configuración de Express (cors, json, rutas)
src/config/          Conexión a BD y configuraciones de terceros
src/controllers/     Controladores HTTP
src/services/        Lógica de negocio
src/models/          Modelos relacionales
src/middlewares/     JWT, RBAC y manejo de errores
src/routes/          Enrutadores modulares
```

## Cómo ejecutarlo

```bash
npm install
cp .env.example .env     # en PowerShell: Copy-Item .env.example .env
npm run dev
# http://localhost:3000/api/v1/health
```
