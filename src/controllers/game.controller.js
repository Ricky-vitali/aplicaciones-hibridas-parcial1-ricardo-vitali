import * as gameService from '../services/game.service.js';

export async function getAll(req, res) {
  try {
    const { section, genre } = req.query;
    const games = await gameService.getAllGames({ section, genre });
    res.json(games);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

export async function create(req, res) {
  try {
    const { name, description, link, img, platforms, genres, section, studioId } = req.body;

    if (!name || !description || !link || !section || !studioId) {
      return res.status(400).json({
        error: 'Faltan campos obligatorios: name, description, link, section, studioId',
      });
    }

    const game = await gameService.createGame({ name, description, link, img, platforms, genres, section, studioId });
    res.status(201).json(game);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

export async function update(req, res) {
  try {
    const updated = await gameService.updateGame(req.params.id, req.body);
    if (!updated) return res.status(404).json({ error: 'Juego no encontrado' });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

export async function remove(req, res) {
  try {
    const deleted = await gameService.deleteGame(req.params.id);
    if (!deleted) return res.status(404).json({ error: 'Juego no encontrado' });
    res.json({ message: 'Juego eliminado exitosamente' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
