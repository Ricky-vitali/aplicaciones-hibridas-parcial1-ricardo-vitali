import 'dotenv/config';
import express from 'express';
import { fileURLToPath } from 'url';
import { dirname, join }  from 'path';
import { connectDB }      from './db/mongo.js';
import webRoutes          from './routes/web.routes.js';
import gameRoutes         from './routes/game.routes.js';
import studioRoutes       from './routes/studio.routes.js';
import adminRoutes        from './routes/admin.routes.js';

const __dirname = dirname(fileURLToPath(import.meta.url));

const app  = express();
const PORT = process.env.PORT || 3333;

/* ── Middleware ─────────────────────────────────────────── */
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

/* ── View engine ────────────────────────────────────────── */
app.set('view engine', 'ejs');
app.set('views', join(__dirname, 'views'));

/* ── Routes ─────────────────────────────────────────────── */
app.use('/',            webRoutes);
app.use('/admin',       adminRoutes);
app.use('/api/games',   gameRoutes);
app.use('/api/studios', studioRoutes);

/* ── 404 handler ─────────────────────────────────────────── */
app.use((req, res) => {
  res.status(404).send('<h2 style="font-family:sans-serif;padding:2rem">404 — Página no encontrada</h2>');
});

/* ── Start ───────────────────────────────────────────────── */
connectDB()
  .then(() => {
    app.listen(PORT, () =>
      console.log(`Servidor corriendo en http://localhost:${PORT}`)
    );
  })
  .catch((err) => {
    console.error('Error al conectar con MongoDB:', err.message);
    process.exit(1);
  });
