import { Router }          from 'express';
import * as studioService  from '../services/studio.service.js';
import * as gameService    from '../services/game.service.js';

const router = Router();

/* ── Home ─────────────────────────────────────────────────── */
router.get('/', (_req, res) => {
  res.render('home', { title: 'Inicio' });
});

/* ── Section page ─────────────────────────────────────────── */
router.get('/sections/:section', async (req, res) => {
  try {
    const { section } = req.params;
    const games = await gameService.getGamesBySection(section);
    res.render('section', { title: section, section, games });
  } catch (err) {
    res.status(500).send(err.message);
  }
});

/* ── Studios list ─────────────────────────────────────────── */
router.get('/studios', async (_req, res) => {
  try {
    const studios = await studioService.getAllStudios();
    res.render('studios', { title: 'Estudios', studios });
  } catch (err) {
    res.status(500).send(err.message);
  }
});

/* ── Studio games ─────────────────────────────────────────── */
router.get('/studios/:id/games', async (req, res) => {
  try {
    const { id }          = req.params;
    const [studio, games] = await Promise.all([
      studioService.getStudioById(id),
      gameService.getGamesByStudioId(id),
    ]);

    if (!studio) return res.status(404).send('Estudio no encontrado');

    res.render('studio-games', {
      title: `Juegos de ${studio.name}`,
      studio,
      games,
    });
  } catch (err) {
    res.status(500).send(err.message);
  }
});

export default router;
