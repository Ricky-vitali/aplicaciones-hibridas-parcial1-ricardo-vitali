import * as studioService from '../services/studio.service.js';
import * as gameService   from '../services/game.service.js';

export async function getAll(req, res) {
  try {
    const studios = await studioService.getAllStudios();
    res.json(studios);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

export async function create(req, res) {
  try {
    const { name, photo, description } = req.body;

    if (!name || !description) {
      return res.status(400).json({ error: 'Faltan campos obligatorios: name, description' });
    }

    const studio = await studioService.createStudio({ name, photo, description });
    res.status(201).json(studio);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

export async function getStudioGames(req, res) {
  try {
    const games = await gameService.getGamesByStudioId(req.params.id);
    res.json(games);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
