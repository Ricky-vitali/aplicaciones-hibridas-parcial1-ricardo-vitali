import { ObjectId } from 'mongodb';
import { getDB }    from '../db/mongo.js';

const col = () => getDB().collection('studios');

export async function getAllStudios() {
  return col().find().toArray();
}

export async function getStudioById(id) {
  return col().findOne({ _id: new ObjectId(id) });
}

export async function createStudio({ name, photo, description }) {
  const doc = {
    name,
    photo: photo || `https://picsum.photos/seed/${Date.now()}/300/300`,
    description,
  };
  const { insertedId } = await col().insertOne(doc);
  return { _id: insertedId, ...doc };
}

export async function updateStudio(id, { name, photo, description }) {
  const update = {};
  if (name)        update.name        = name;
  if (photo)       update.photo       = photo;
  if (description) update.description = description;
  return col().findOneAndUpdate(
    { _id: new ObjectId(id) },
    { $set: update },
    { returnDocument: 'after' }
  );
}

export async function deleteStudio(id) {
  const { deletedCount } = await col().deleteOne({ _id: new ObjectId(id) });
  return deletedCount > 0;
}
