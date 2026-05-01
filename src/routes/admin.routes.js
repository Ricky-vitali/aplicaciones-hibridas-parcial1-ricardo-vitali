import { Router }           from 'express';
import * as studioService   from '../services/studio.service.js';
import * as gameService     from '../services/game.service.js';

const router = Router();

/* ── Dashboard ─────────────────────────────────────────────── */
router.get('/', async (_req, res) => {
  try {
    const [studios, games] = await Promise.all([
      studioService.getAllStudios(),
      gameService.getAllGames(),
    ]);
    res.render('admin/dashboard', { title: 'Admin', studios, games });
  } catch (err) {
    res.status(500).send(err.message);
  }
});

/* ── Studios ──────────────────────────────────────────────── */
router.get('/studios', async (req, res) => {
  try {
    const studios = await studioService.getAllStudios();
    res.render('admin/studios', {
      title: 'Admin — Estudios',
      studios,
      msg: req.query.msg || null,
    });
  } catch (err) {
    res.status(500).send(err.message);
  }
});

router.get('/studios/new', (_req, res) => {
  res.render('admin/studio-form', {
    title:  'Nuevo Estudio',
    studio: null,
    errors: [],
  });
});

router.post('/studios', async (req, res) => {
  const { name, photo, description } = req.body;
  if (!name || !description) {
    return res.render('admin/studio-form', {
      title:  'Nuevo Estudio',
      studio: req.body,
      errors: ['El nombre y la descripción son obligatorios.'],
    });
  }
  try {
    await studioService.createStudio({ name, photo, description });
    res.redirect('/admin/studios?msg=Estudio+creado+exitosamente');
  } catch (err) {
    res.status(500).send(err.message);
  }
});

router.get('/studios/:id/edit', async (req, res) => {
  try {
    const studio = await studioService.getStudioById(req.params.id);
    if (!studio) return res.status(404).send('Estudio no encontrado');
    res.render('admin/studio-form', {
      title:  'Editar Estudio',
      studio,
      errors: [],
    });
  } catch (err) {
    res.status(500).send(err.message);
  }
});

router.post('/studios/:id/update', async (req, res) => {
  const { name, photo, description } = req.body;
  if (!name || !description) {
    const studio = await studioService.getStudioById(req.params.id).catch(() => req.body);
    return res.render('admin/studio-form', {
      title:  'Editar Estudio',
      studio: { ...studio, ...req.body, _id: req.params.id },
      errors: ['El nombre y la descripción son obligatorios.'],
    });
  }
  try {
    await studioService.updateStudio(req.params.id, { name, photo, description });
    res.redirect('/admin/studios?msg=Estudio+actualizado+exitosamente');
  } catch (err) {
    res.status(500).send(err.message);
  }
});

router.post('/studios/:id/delete', async (req, res) => {
  try {
    await studioService.deleteStudio(req.params.id);
    res.redirect('/admin/studios?msg=Estudio+eliminado');
  } catch (err) {
    res.status(500).send(err.message);
  }
});

/* ── Games ────────────────────────────────────────────────── */
router.get('/games', async (req, res) => {
  try {
    const [games, studios] = await Promise.all([
      gameService.getAllGames(),
      studioService.getAllStudios(),
    ]);
    const studioMap = {};
    studios.forEach(s => { studioMap[s._id.toString()] = s.name; });
    res.render('admin/games', {
      title: 'Admin — Juegos',
      games,
      studioMap,
      msg: req.query.msg || null,
    });
  } catch (err) {
    res.status(500).send(err.message);
  }
});

router.get('/games/new', async (_req, res) => {
  try {
    const studios = await studioService.getAllStudios();
    res.render('admin/game-form', {
      title:   'Nuevo Juego',
      game:    null,
      studios,
      errors:  [],
    });
  } catch (err) {
    res.status(500).send(err.message);
  }
});

router.post('/games', async (req, res) => {
  const { name, description, link, img, platforms, genres, section, studioId } = req.body;
  if (!name || !description || !link || !section || !studioId) {
    const studios = await studioService.getAllStudios().catch(() => []);
    return res.render('admin/game-form', {
      title:   'Nuevo Juego',
      game:    req.body,
      studios,
      errors:  ['El nombre, la descripción, el link, la sección y el estudio son obligatorios.'],
    });
  }
  try {
    await gameService.createGame({ name, description, link, img, platforms, genres, section, studioId });
    res.redirect('/admin/games?msg=Juego+creado+exitosamente');
  } catch (err) {
    res.status(500).send(err.message);
  }
});

router.get('/games/:id/edit', async (req, res) => {
  try {
    const [game, studios] = await Promise.all([
      gameService.getGameById(req.params.id),
      studioService.getAllStudios(),
    ]);
    if (!game) return res.status(404).send('Juego no encontrado');
    res.render('admin/game-form', {
      title:   'Editar Juego',
      game,
      studios,
      errors:  [],
    });
  } catch (err) {
    res.status(500).send(err.message);
  }
});

router.post('/games/:id/update', async (req, res) => {
  const { name, description, link, section, studioId } = req.body;
  if (!name || !description || !link || !section || !studioId) {
    const studios = await studioService.getAllStudios().catch(() => []);
    return res.render('admin/game-form', {
      title:   'Editar Juego',
      game:    { ...req.body, _id: req.params.id },
      studios,
      errors:  ['El nombre, la descripción, el link, la sección y el estudio son obligatorios.'],
    });
  }
  try {
    await gameService.updateGame(req.params.id, req.body);
    res.redirect('/admin/games?msg=Juego+actualizado+exitosamente');
  } catch (err) {
    res.status(500).send(err.message);
  }
});

router.post('/games/:id/delete', async (req, res) => {
  try {
    await gameService.deleteGame(req.params.id);
    res.redirect('/admin/games?msg=Juego+eliminado');
  } catch (err) {
    res.status(500).send(err.message);
  }
});

export default router;
