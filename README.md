# GameCatalog

Un catálogo de videojuegos construido con **Node.js**, **Express**, **MongoDB** (driver nativo) y plantillas **EJS**.

---

## Stack Tecnológico

| Capa          | Tecnología                  |
|---------------|-----------------------------|
| Runtime       | Node.js (ES Modules)        |
| Servidor      | Express 4                   |
| Base de datos | MongoDB 6 (driver nativo)   |
| Vistas        | EJS                         |
| Configuración | dotenv                      |

---

## Requisitos Previos

Asegurate de tener instalado lo siguiente antes de comenzar:

- **Node.js** v18 o superior → https://nodejs.org
- **MongoDB Community Server** → https://www.mongodb.com/try/download/community
- **npm** (viene con Node.js)

Verificá tus versiones:

```bash
node -v
npm -v
mongod --version
```

---

## Configuración Inicial

### 1. Navegar a la carpeta del proyecto

```bash
cd game-catalog
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar variables de entorno

Ya se incluye un archivo `.env` con valores por defecto. Abrilo y ajustá si es necesario:

```env
PORT=3333
MONGODB_URI=mongodb://localhost:27017
DB_NAME=AH20232CP1
```

> Si tu instancia de MongoDB corre en un host o puerto diferente, actualizá `MONGODB_URI` según corresponda.  
> Ejemplo con autenticación: `mongodb://usuario:contraseña@localhost:27017`

---

## Iniciar MongoDB

MongoDB debe estar corriendo antes de iniciar la aplicación.

**Opción A — ejecutarlo manualmente:**

```bash
mongod --dbpath C:\data\db
```

> Si la carpeta `C:\data\db` no existe, creala primero:
> ```bash
> mkdir C:\data\db
> ```

**Opción B — iniciarlo como servicio de Windows** (si instalaste MongoDB con la opción de servicio):

```bash
net start MongoDB
```

**Opción C — MongoDB ya está corriendo** (verificá con):

```bash
mongosh --eval "db.adminCommand('ping')"
```

---

## Poblar la Base de Datos

Cargá datos de ejemplo (3 estudios + 10 juegos en las 5 categorías):

```bash
npm run seed
```

Salida esperada:

```
MongoDB connected → database: AH20232CP1
✔ Seed completo — 6 estudios y 10 juegos insertados.
```

> Ejecutar el seed nuevamente **borrará** los datos existentes y los volverá a insertar.

---

## Ejecutar la Aplicación

### Modo desarrollo (reinicio automático ante cambios en archivos)

```bash
npm run dev
```

### Modo producción

```bash
npm start
```

El servidor inicia en:

```
http://localhost:3333
```

---

## Páginas

| URL | Descripción |
|-----|-------------|
| `/` | Inicio — explorar por categoría |
| `/sections/action` | Juegos de Acción |
| `/sections/rpg` | Juegos de RPG |
| `/sections/strategy` | Juegos de Estrategia |
| `/sections/indie` | Juegos Indie |
| `/sections/horror` | Juegos de Terror |
| `/studios` | Todos los estudios |
| `/studios/:id/games` | Juegos de un estudio específico |

---

## Modelos de Datos

### Juego (`games`)

```json
{
  "_id": "ObjectId",
  "name": "Nombre del juego",
  "description": "Descripción del juego",
  "link": "https://store.steampowered.com/...",
  "img": "https://picsum.photos/seed/game/600/400",
  "platforms": ["PC", "PlayStation 5", "Xbox Series X"],
  "genres": ["RPG", "Acción"],
  "section": "rpg",
  "studioId": "ObjectId"
}
```

### Estudio (`studios`)

```json
{
  "_id": "ObjectId",
  "name": "Nombre del estudio",
  "photo": "https://picsum.photos/seed/studio/300/300",
  "description": "Descripción del estudio"
}
```

---

## API REST

### Juegos

```
GET    /api/games                          → listar todos los juegos
GET    /api/games?section=rpg              → filtrar por sección
GET    /api/games?genre=RPG                → filtrar por género
GET    /api/games?section=rpg&genre=RPG    → ambos filtros
POST   /api/games                          → crear un juego
PUT    /api/games/:id                      → actualizar un juego
DELETE /api/games/:id                      → eliminar un juego
```

**Cuerpo POST / PUT (JSON):**

```json
{
  "name": "Mi Juego",
  "description": "Un juego increíble.",
  "link": "https://store.steampowered.com/app/ejemplo",
  "img": "https://picsum.photos/seed/ejemplo/600/400",
  "platforms": ["PC", "PlayStation 5"],
  "genres": ["RPG", "Acción"],
  "section": "rpg",
  "studioId": "<ObjectId válido>"
}
```

> `section` debe ser uno de: `action`, `rpg`, `strategy`, `indie`, `horror`  
> `platforms` y `genres` pueden ser un array JSON o una cadena separada por comas: `"PC, PlayStation 5"`  
> `img` es opcional — se usa una imagen aleatoria de picsum si se omite

### Estudios

```
GET  /api/studios              → listar todos los estudios
POST /api/studios              → crear un estudio
GET  /api/studios/:id/games    → todos los juegos de un estudio
```

**Cuerpo POST (JSON):**

```json
{
  "name": "Mi Estudio",
  "description": "Un gran estudio de videojuegos.",
  "photo": "https://picsum.photos/seed/estudio/300/300"
}
```

> `photo` es opcional — se usa una imagen aleatoria si se omite

---

## Estructura del Proyecto

```
game-catalog/
├── .env                           ← configuración de entorno
├── .env.example                   ← plantilla de variables de entorno
├── package.json
└── src/
    ├── app.js                     ← app Express + punto de entrada del servidor
    ├── seed.js                    ← seeder de base de datos
    ├── db/
    │   └── mongo.js               ← conexión a MongoDB (singleton)
    ├── routes/
    │   ├── web.routes.js          ← rutas de páginas EJS
    │   ├── game.routes.js         ← /api/games
    │   └── studio.routes.js       ← /api/studios
    ├── controllers/
    │   ├── game.controller.js     ← manejo de request/response de juegos
    │   └── studio.controller.js   ← manejo de request/response de estudios
    ├── services/
    │   ├── game.service.js        ← operaciones de base de datos de juegos
    │   └── studio.service.js      ← operaciones de base de datos de estudios
    └── views/
        ├── partials/
        │   ├── header.ejs         ← head HTML + nav + CSS compartidos
        │   └── footer.ejs         ← footer compartido
        ├── home.ejs
        ├── section.ejs
        ├── studios.ejs
        ├── studio-games.ejs
        └── admin/
            ├── dashboard.ejs
            ├── studios.ejs
            ├── studio-form.ejs
            ├── games.ejs
            └── game-form.ejs
```

---

## Scripts de npm

| Comando | Descripción |
|---------|-------------|
| `npm start` | Iniciar el servidor (producción) |
| `npm run dev` | Iniciar con recarga automática ante cambios (Node 18+) |
| `npm run seed` | Limpiar y re-poblar la base de datos con datos de ejemplo |

---

## Problemas Comunes

**`MongoServerError: connect ECONNREFUSED`**  
MongoDB no está corriendo. Inicialo con `mongod` o `net start MongoDB`.

**`Error: Cannot find module '...'`**  
Las dependencias no están instaladas. Ejecutá `npm install`.

**El puerto 3333 ya está en uso**  
Cambiá el valor de `PORT` en `.env` a otro puerto, ej. `3000`.

**El seed corre pero no aparecen datos**  
Asegurate de que `DB_NAME` en `.env` coincida con la base de datos de tu servidor MongoDB. Podés verificarlo en la consola con `mongosh` → `show dbs`.
