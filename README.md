# ControlLabs API

Sistema de préstamo de salas de cómputo del SENA (ADSO). API REST con Express 5, TypeScript, Arquitectura Limpia y PostgreSQL + Prisma.

```
server.ts                 Arranque HTTP (conecta Prisma, escucha, apagado ordenado)
src/app.ts                Express: cors, logger, json, rutas, 404 y errores globales
src/routes/               Routers por recurso (loans, users, rooms, equipment, incidents, dashboard)
src/controllers/          Adaptadores HTTP
src/middlewares/          logger, validación de DTO/query/params, manejador global de errores
src/services/             Reglas de negocio
src/repositories/         Contratos y adaptadores de persistencia (Prisma)
src/errors/               DomainError
src/db/                   URL de conexión y cliente Prisma
prisma/schema.prisma      Modelo Prisma     ·     bd.sql   Esquema y datos semilla
docs/GUIA_PASO_A_PASO.md  Pasos y commits de las sesiones 2 a 5
```

## Ejecutar

```bash
npm install
cp .env.example .env                 # completa PGPASSWORD
psql -U postgres -c "CREATE DATABASE controllabs;"
psql -U postgres -d controllabs -f bd.sql
npm run db:generate && npm run build && npm run dev
# GET http://localhost:5000/api/v1/health
```
