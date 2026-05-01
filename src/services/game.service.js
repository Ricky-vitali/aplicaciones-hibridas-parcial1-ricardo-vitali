import { ObjectId } from 'mongodb';
import { getDB }    from '../db/mongo.js';

const col = () => getDB().collection('games');

function parsePlatforms(platforms) {
  if (Array.isArray(platforms)) return platforms.map(p => p.trim()).filter(Boolean);
  return String(platforms || '').split(',').map(p => p.trim()).filter(Boolean);
}

function parseGenres(genres) {
  if (Array.isArray(genres)) return genres.map(g => g.trim()).filter(Boolean);
  return String(genres || '').split(',').map(g => g.trim()).filter(Boolean);
}

export async function getAllGames({ section, genre } = {}) {
  const query = {};
  if (section) query.section = section;
  if (genre)   query.genres  = genre;
  return col().find(query).toArray();
}

export async function getGameById(id) {
  return col().findOne({ _id: new ObjectId(id) });
}

export async function createGame({ name, description, link, img, platforms, genres, section, studioId }) {
  const doc = {
    name,
    description,
    link,
    img: img || `https://picsum.photos/seed/${Date.now()}/600/400`,
    platforms: parsePlatforms(platforms),
    genres:    parseGenres(genres),
    section,
    studioId:  new ObjectId(studioId),
  };
  const { insertedId } = await col().insertOne(doc);
  return { _id: insertedId, ...doc };
}

export async function updateGame(id, data) {
  const update = { ...data };
  delete update._id;
  if (update.studioId)  update.studioId  = new ObjectId(update.studioId);
  if (update.platforms) update.platforms  = parsePlatforms(update.platforms);
  if (update.genres)    update.genres     = parseGenres(update.genres);

  return col().findOneAndUpdate(
    { _id: new ObjectId(id) },
    { $set: update },
    { returnDocument: 'after' }
  );
}

export async function deleteGame(id) {
  const { deletedCount } = await col().deleteOne({ _id: new ObjectId(id) });
  return deletedCount > 0;
}

export async function getGamesByStudioId(studioId) {
  return col().find({ studioId: new ObjectId(studioId) }).toArray();
}

export async function getGamesBySection(section) {
  return col().find({ section }).toArray();
}
