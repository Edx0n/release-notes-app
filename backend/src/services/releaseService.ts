import { store } from '../store/db.js';
import { ReleaseEntry } from '../types/release.js';
export const getAll = () => Array.from(store.values());
export const getById = (id: string) => store.get(id);
export const create = (data: Omit<ReleaseEntry, 'id' | 'date'>) => {
  const id = Math.random().toString(36).substring(7);
  const entry: ReleaseEntry = { ...data, id, date: new Date().toISOString() };
  store.set(id, entry);
  return entry;
};
export const remove = (id: string) => store.delete(id);