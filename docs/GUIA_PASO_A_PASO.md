# ControlLabs — Guía paso a paso (Sesiones 1 a 5)

Repositorio destino (nuevo, vacío): `https://github.com/JssLro/Control-Labs-Api---JL.git`

Cada **módulo** termina con un commit (Conventional Commits) y cada **sesión** vive en su rama, que se integra a `main` con un merge (o Pull Request) y se sube a GitHub.
Cada commit de `git log` es un paso de esta guía: `git show <hash>` muestra qué archivos cambia.

## 0. Dos formas de llegar al mismo resultado

**Forma rápida (el historial ya está hecho).** Descomprime `ControlLabs_proyecto_completo.zip`, entra a la carpeta y:
```bash
git remote -v                       # ya apunta a origin = https://github.com/JssLro/Control-Labs-Api---JL.git
git push -u origin main
git push origin feat/migracion-typescript feat/middlewares-validacion feat/capa-servicios feat/prisma-postgresql
```
Si no te deja por autor o credenciales: `git config user.name "Tu Nombre"` y `git config user.email "tu@correo"`; GitHub pedirá login o token.
Para cambiar el autor de los commits antes de subir: `git rebase -r --root --exec "git commit --amend --reset-author --no-edit"`.

**Forma manual (hacerlo tú, módulo a módulo).** Sigue las sesiones 1 a 5 de abajo. El código de cada paso está en el proyecto entregado.

Requisitos: `node -v && npm -v` (Node LTS) y Git instalado.

---

## SESIÓN 1 — Scaffold, .env y commit base

### Módulo 1.1 — Proyecto base
```bash
mkdir control-labs-api && cd control-labs-api
git init -b main
git remote add origin https://github.com/JssLro/Control-Labs-Api---JL.git
git config user.name "Tu Nombre"
git config user.email "tu@correo"
npm init -y
npm install express dotenv cors
npm install -D nodemon
mkdir -p src/config src/controllers src/services src/models src/middlewares src/routes
```
Crea (copiando del `ControlLabs_Sesion1.zip`): `server.js`, `src/app.js`, `.env.example`, `README.md`; en `package.json` pon `"main": "server.js"`, `"start": "node server.js"`, `"dev": "nodemon server.js"`.
Copia `.env.example` a `.env` (el `.env` no se sube).

`.gitignore` (escríbelo con un editor; el `echo "...\n..."` de la guía falla en PowerShell):
```
node_modules/
.env
```
Prueba: `npm run dev` → `http://localhost:3000/api/v1/health`.
```bash
git add .
git commit -m "feat(base): inicializa estructura base, variables .env y servidor Express para ControlLabs"
git push -u origin main
```
Verifica en GitHub que **no** aparezcan `node_modules` ni `.env`.

---

## SESIÓN 2 — Migración a TypeScript y enrutamiento modular

```bash
git switch main && git pull --ff-only origin main
git switch -c feat/migracion-typescript
```

### Módulo 2.1 — TypeScript y configuración
1. `npm install -D typescript tsx @types/node @types/express @types/cors`
2. `tsconfig.json` (compila `server.ts` + `src/**` hacia `dist/`, CommonJS, `strict`).
3. En `package.json` → `"dev": "tsx watch server.ts"`, `"build": "tsc"`, `"start": "node dist/server.js"`.
4. `.gitignore`: `node_modules/`, `dist/`, `.env`, `.env.*`, `!.env.example`. Crea `.env.example` con `PORT=5000`.
```bash
git add . && git commit -m "chore(ts): agrega TypeScript, tsx y tipos; configura tsconfig, scripts y .gitignore"
```

### Módulo 2.2 — Migrar `server.js` y `app.js`
1. Crea `server.ts` y `src/app.ts` (mismo comportamiento que los `.js`, con tipos `Request`/`Response`).
2. `npm run build` debe compilar sin errores.
3. Elimina las fuentes JS ya portadas: `git rm server.js src/app.js`
4. `git ls-files 'src/**/*.js'` debe devolver 0 resultados.
```bash
git add . && git commit -m "feat(migration): migra API a TypeScript"
```

### Módulo 2.3 — Préstamos (`loans`)
Crea `src/controllers/loan.controller.ts`, `src/routes/loan.routes.ts`, `src/routes/index.ts` y monta en `app.ts`:
`app.use('/api/v1', apiRoutes)`. Los handlers responden **501** (aún no hay servicio) y dejan un `TODO`.
Los paths estáticos (`/search`) van **antes** que los dinámicos (`/:id`).
```bash
git add . && git commit -m "feat(loans): agrega router y controlador de préstamos y el agregador de rutas"
```

### Módulos 2.4 a 2.7 — Taller de la guía PDF (URLs deducidas, `PATCH` para cambios parciales)

| Módulo | Endpoints | Archivos |
|---|---|---|
| Usuarios | `GET /users`, `POST /users`, `GET /users/:id`, `PATCH /users/:id`, `DELETE /users/:id` (lógico) | `user.controller.ts`, `user.routes.ts` |
| Ambientes | `GET /rooms`, `POST /rooms`, `PATCH /rooms/:id` | `room.*` |
| Equipos | `POST /equipment`, `GET /equipment?roomId=`, `PATCH /equipment/:id` | `equipment.*` |
| Novedades | `POST /incidents`, `GET /incidents`, `PATCH /incidents/:id` | `incident.*` |
| Dashboard | `GET /dashboard/summary` | `dashboard.*` |

Después de **cada** módulo: registra el router en `src/routes/index.ts`, ejecuta `npm run build` y haz commit:
```bash
git add . && git commit -m "feat(users): agrega router y controlador de usuarios con PATCH y borrado lógico"
git add . && git commit -m "feat(rooms): agrega router y controlador de ambientes con PATCH"
git add . && git commit -m "feat(equipment): agrega router y controlador de equipos con filtro por ambiente y PATCH"
git add . && git commit -m "feat(incidents): agrega router y controlador de novedades con PATCH de estado"
git add . && git commit -m "feat(dashboard): agrega router y controlador del panel (GET /dashboard/summary)"
```

### Probar (Thunder Client, `npm run dev`, puerto 5000)
`POST /api/v1/loans`, `GET /api/v1/loans/search?room=302`, `GET /api/v1/loans/801`, `PUT /api/v1/loans/801/accept`,
y los de la tabla anterior → **501** en todos (esperado: el router encontró el handler; no hay datos reales todavía).
En el `POST`, header `Content-Type: application/json` (Thunder Client lo agrega con Body → JSON).

### Cerrar la sesión
```bash
npm run build && git diff --check && git status
git push -u origin feat/migracion-typescript
```
Integra a `main`: abre el **Pull Request** en GitHub (problema, solución, pruebas) y fusiónalo, o hazlo local:
```bash
git switch main && git merge --no-ff feat/migracion-typescript -m "Merge pull request: feat/migracion-typescript"
git push origin main
```
(Si fusionas por PR en GitHub: `git switch main && git pull --ff-only origin main`.)

---

## SESIÓN 3 — Middlewares, DTO y manejo global de errores

```bash
git switch -c feat/middlewares-validacion
```

### Módulo 3.1 — Logger de auditoría
`src/middlewares/logger.middleware.ts` imprime `[AUDIT SENA] [fecha-ISO] MÉTODO /ruta`.
En `app.ts`: `cors()` → `requestLogger` → `express.json()` (el logger va **antes** del parser).
```bash
git add . && git commit -m "feat(middlewares): agrega requestLogger de auditoría [AUDIT SENA]"
```

### Módulo 3.2 — DTO y validación en runtime
* `src/dtos/loan.dto.ts` → `ICreateLoanDTO` (`aula`, `numeroPC`, `nombreGuardaEntrega`, `instructorRecibe`).
* `src/middlewares/validateLoan.middleware.ts` → type guard `isCreateLoanDTO` + `validateLoanPayload` (responde 400).
* En `loan.routes.ts`: `router.post('/', validateLoanPayload, LoanController.createLoan)`.

La interfaz TypeScript se borra al compilar: lo que valida el JSON real es el middleware.
```bash
git add . && git commit -m "feat(loans): agrega DTO ICreateLoanDTO y middleware validateLoanPayload (type guard en runtime)"
```

### Módulo 3.3 — Manejador global de errores y 404
* `src/middlewares/errorHandler.middleware.ts` (4 parámetros: `err, req, res, next`): JSON malformado → 400; resto → 500 genérico.
* `app.ts`, en este orden exacto: cors → logger → json → health → `/api/v1` → (ruta `/__test/error` solo fuera de producción) → 404 → `globalErrorHandler`.
```bash
git add . && git commit -m "feat(errors): agrega manejador global de errores, respuesta 404 y ruta de prueba /__test/error"
```

### Pruebas (puerto 5000)
| Prueba | Petición | Esperado |
|---|---|---|
| A | `POST /api/v1/loans` `{"aula":"301","numeroPC":12,"nombreGuardaEntrega":"Laura Gómez","instructorRecibe":"Carlos Ruiz"}` | pasa el validador → controlador (**501**) |
| B | igual, sin `nombreGuardaEntrega` | **400** |
| C | igual, con `"numeroPC":"doce"` | **400** (`"12"` ≠ `12`: el validador comprueba `typeof`) |
| D | `GET /__test/error` | **500** con JSON genérico, sin stack |
| — | `GET /api/v1/nada` | **404** |
| — | `POST` con JSON roto | **400** |

En consola debe verse una línea `[AUDIT SENA]` por intento, incluso para los inválidos.

```bash
git push -u origin feat/middlewares-validacion
git switch main && git merge --no-ff feat/middlewares-validacion -m "Merge pull request: feat/middlewares-validacion" && git push origin main
```

> `verifyRole` (roles/RBAC) **no** se implementa aquí: la guía lo deja para cuando exista autenticación real.

---

## SESIÓN 4 — Capa de servicios y modelo relacional

```bash
git switch -c feat/capa-servicios
```

### Módulo 4.1 — Modelo relacional
`bd.sql` en la raíz: tablas `users`, `rooms`, `equipment`, `loans`, `incidents`, índices y datos semilla (salas 301–510).
```bash
git add . && git commit -m "feat(db): agrega bd.sql con el modelo relacional PostgreSQL (users, rooms, equipment, loans, incidents) y datos semilla"
```

### Módulo 4.2 — Errores de dominio
`src/errors/domain.error.ts` → `DomainError` con códigos `VALIDATION_ERROR | NOT_FOUND | CONFLICT`.
```bash
git add . && git commit -m "feat(errors): agrega DomainError con códigos VALIDATION_ERROR, NOT_FOUND y CONFLICT"
```

### Módulo 4.3 — DTO y validador alineados a `loans`
`ICreateLoanDTO` pasa a `{ roomId, instructorId, guardaId, numeroPc }` y el validador exige UUID y rechaza campos extra.
```bash
git add . && git commit -m "refactor(loans): alinea DTO y validador con la tabla loans (roomId, instructorId, guardaId, numeroPc)"
```

### Módulo 4.4 — Repositorio
`src/repositories/loan.repository.ts` (contrato) + `in-memory-loan.repository.ts` (usa un `Map`; se pierde al reiniciar).
```bash
git add . && git commit -m "feat(loans): agrega contrato LoanRepository y adaptador InMemoryLoanRepository"
```

### Módulo 4.5 — Servicio
`src/services/loan.service.ts`: `numeroPc` entero > 0, normaliza UUID, `acceptLoan` solo desde `PENDIENTE_APROBACION` (si no: 404 o 409).
El servicio **no** importa Express.
```bash
git add . && git commit -m "feat(loans): agrega LoanService con reglas de negocio (cantidad positiva y transición pendiente→aprobado)"
```

### Módulo 4.6 — Conectar todo
`src/container.ts` (crea repositorio + servicio **una sola vez**), `loan.controller.ts` async (201/200), `errorHandler` traduce
`DomainError` (400/404/409) y `loan.routes.ts`.
```bash
git add . && git commit -m "feat(loans): conecta controlador async, container, manejo de DomainError (400/404/409) y rutas al servicio"
```

### Pruebas
```
POST http://localhost:5000/api/v1/loans   {"roomId":"d3eebc99-9c0b-4ef8-bb6d-6bb9bd380d44","instructorId":"c2eebc99-9c0b-4ef8-bb6d-6bb9bd380c33","guardaId":"b1eebc99-9c0b-4ef8-bb6d-6bb9bd380b22","numeroPc":1}   → 201
GET  /api/v1/loans/search?roomId=<uuid>   → 200
POST con "numeroPc": 0                    → 400 VALIDATION_ERROR
GET  /api/v1/loans/999                    → 404 NOT_FOUND
PUT  /api/v1/loans/1/accept (1.ª vez)     → 200
PUT  /api/v1/loans/1/accept (2.ª vez)     → 409 CONFLICT
```

```bash
git push -u origin feat/capa-servicios
git switch main && git merge --no-ff feat/capa-servicios -m "Merge pull request: feat/capa-servicios" && git push origin main
```

---

## SESIÓN 5 — PostgreSQL + Prisma ORM

```bash
git switch -c feat/prisma-postgresql
```

### Módulo 5.1 — Dependencias y variables
```bash
npm install @prisma/client
npm install -D prisma
```
Scripts: `db:generate`, `db:pull`, `db:migrate`, `db:studio`. En `.env.example` y en **tu** `.env` agrega
`PGHOST, PGPORT, PGDATABASE, PGUSER, PGPASSWORD, PGSCHEMA` (sin `DATABASE_URL`: el código la compone). La contraseña solo va en `.env`.
```bash
git add . && git commit -m "chore(prisma): agrega Prisma ORM, scripts db:* y variables PG* en .env.example"
```

### Módulo 5.2 — Esquema y conexión
`prisma/schema.prisma` (modelos con `@map`/`@@map`), `prisma.config.ts`, `src/db/database-url.ts` (compone la URL), `src/db/prisma.ts` (un único `PrismaClient`).
```bash
git add . && git commit -m "feat(db): agrega schema.prisma, prisma.config.ts y cliente compartido (URL compuesta desde PG* del .env)"
```

### Módulo 5.3 — Repositorio Prisma
El `id` ahora es **BIGINT → string** (`loan.repository.ts` cambia `id: number` por `id: string`).
`PrismaLoanRepository` traduce `P2003`/`P2004` a errores esperados; `updateMany` con `estado` esperado hace la aceptación atómica.
Elimina el repositorio en memoria (`git rm`).
```bash
git add . && git commit -m "feat(loans): agrega PrismaLoanRepository (id BIGINT como texto) y retira el adaptador en memoria"
```

### Módulo 5.4 — Servicio, validadores, controlador y container
* `validateLoanIdParameter` (BIGINT positivo) y `validateLoanSearchQuery` (UUID) en el middleware; usados en `loan.routes.ts`.
* `LoanService` deja de validar cantidad (lo hace el `CHECK` de PostgreSQL); conserva la transición de aceptación.
* Controlador con `try/catch` → `next(error)`; `container.ts` inyecta `PrismaLoanRepository`.
```bash
git add . && git commit -m "refactor(loans): conecta servicio, controlador (try/catch + next), validadores de id/query y container a Prisma"
```

### Módulo 5.5 — Arranque y apagado ordenado
`server.ts`: `await prisma.$connect()` antes de `listen`; en `SIGINT`/`SIGTERM` cierra el servidor y hace `$disconnect()`.
```bash
git add . && git commit -m "feat(server): conecta Prisma antes de escuchar y cierra la conexión con apagado ordenado (SIGINT/SIGTERM)"
```

### Ejecutar y probar
```bash
psql -U postgres -c "CREATE DATABASE controllabs;"
psql -U postgres -d controllabs -f bd.sql          # una sola vez
npm install                                        # genera package-lock.json (commitéalo); luego usa npm ci
npx prisma validate
npm run db:generate
npm run build
npm run dev
```
No uses `prisma migrate dev` contra esta base: el esquema viene de `bd.sql`.
Obtén IDs reales: `SELECT id, nombre FROM rooms WHERE nombre = 'Sala 301';` y `SELECT id, nombre, rol FROM users;`.
Los UUID de instructor y guarda del ejemplo (`c2eebc99-…`, `b1eebc99-…`) sí existen por el seed; el de la sala **no** (se genera aleatorio).

| Petición | Esperado |
|---|---|
| `POST /api/v1/loans` con UUID reales | 201, `data.id` como texto |
| `GET /api/v1/loans/search?roomId=<uuid>` | 200 |
| `GET /api/v1/loans/99999` | 404 |
| `PUT /api/v1/loans/<id>/accept` dos veces | 200 y luego 409 |
| `POST` con `numeroPc: 0` | 400 (CHECK de PostgreSQL traducido) |
| Reiniciar servidor y consultar | el préstamo sigue ahí |

```bash
git add package-lock.json && git commit -m "chore(deps): agrega package-lock.json"
git push -u origin feat/prisma-postgresql
git switch main && git merge --no-ff feat/prisma-postgresql -m "Merge pull request: feat/prisma-postgresql" && git push origin main
```

---

## Notas y diferencias entre las guías

* **Sesión 1 en JavaScript:** es lo que pide la guía; la Sesión 2 lo migra a TypeScript.
* **Puerto:** Sesión 1 usa 3000; desde la Sesión 2 (`server.ts`) el valor por defecto es 5000.
* **`server.ts` en la raíz:** el `tsconfig.json` entregado en la Sesión 2 compila `server.ts` + `src/**`, por eso `start` es `node dist/server.js` y `dev` es `tsx watch server.ts` (el texto de la guía menciona `src/server.ts`, pero los archivos entregados lo dejan en la raíz).
* **`bd.sql`:** el `controllabs.sql` de la Sesión 4 incluye una tabla `loan_equipment` que el resto del material declara fuera del esquema. Aquí se usa el `bd.sql` del repositorio de referencia (sin esa tabla), coherente con `schema.prisma`.
* **Lo que no cubren estas sesiones:** autenticación (Google OAuth/JWT), roles, y los demás módulos con servicio/BD (usuarios, ambientes, equipos, novedades, dashboard): quedan con respuestas 501.
