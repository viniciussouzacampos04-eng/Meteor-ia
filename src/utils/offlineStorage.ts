import { IdentifiedPlant, CareReminder, PlantCollection, CommunityPost } from '../types';

const STORAGE_KEYS = {
  IDENTIFIED_PLANTS: 'plantacare_identified',
  REMINDERS: 'plantacare_reminders',
  COLLECTIONS: 'plantacare_collections',
  COMMUNITY_POSTS: 'plantacare_community',
  LAST_TIP_DATE: 'plantacare_last_tip',
  LAST_TIP_ID: 'plantacare_last_tip_id',
  OFFLINE_CACHE: 'plantacare_offline',
} as const;

function safeGet<T>(key: string, fallback: T): T {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : fallback;
  } catch {
    return fallback;
  }
}

function safeSet(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // storage full or unavailable
  }
}

export function getIdentifiedPlants(): IdentifiedPlant[] {
  return safeGet(STORAGE_KEYS.IDENTIFIED_PLANTS, []);
}

export function saveIdentifiedPlant(plant: IdentifiedPlant): void {
  const plants = getIdentifiedPlants();
  plants.unshift(plant);
  safeSet(STORAGE_KEYS.IDENTIFIED_PLANTS, plants);
}

export function updateIdentifiedPlant(plant: IdentifiedPlant): void {
  const plants = getIdentifiedPlants();
  const idx = plants.findIndex(p => p.id === plant.id);
  if (idx >= 0) {
    plants[idx] = plant;
    safeSet(STORAGE_KEYS.IDENTIFIED_PLANTS, plants);
  }
}

export function removeIdentifiedPlant(id: string): void {
  const plants = getIdentifiedPlants().filter(p => p.id !== id);
  safeSet(STORAGE_KEYS.IDENTIFIED_PLANTS, plants);
}

export function getReminders(): CareReminder[] {
  return safeGet(STORAGE_KEYS.REMINDERS, []);
}

export function saveReminder(reminder: CareReminder): void {
  const reminders = getReminders();
  const idx = reminders.findIndex(r => r.id === reminder.id);
  if (idx >= 0) {
    reminders[idx] = reminder;
  } else {
    reminders.push(reminder);
  }
  safeSet(STORAGE_KEYS.REMINDERS, reminders);
}

export function removeReminder(id: string): void {
  const reminders = getReminders().filter(r => r.id !== id);
  safeSet(STORAGE_KEYS.REMINDERS, reminders);
}

export function getCollections(): PlantCollection[] {
  return safeGet(STORAGE_KEYS.COLLECTIONS, []);
}

export function saveCollection(collection: PlantCollection): void {
  const collections = getCollections();
  const idx = collections.findIndex(c => c.id === collection.id);
  if (idx >= 0) {
    collections[idx] = collection;
  } else {
    collections.push(collection);
  }
  safeSet(STORAGE_KEYS.COLLECTIONS, collections);
}

export function removeCollection(id: string): void {
  const collections = getCollections().filter(c => c.id !== id);
  safeSet(STORAGE_KEYS.COLLECTIONS, collections);
}

export function getCommunityPosts(): CommunityPost[] {
  return safeGet(STORAGE_KEYS.COMMUNITY_POSTS, []);
}

export function saveCommunityPosts(posts: CommunityPost[]): void {
  safeSet(STORAGE_KEYS.COMMUNITY_POSTS, posts);
}

export function getLastTipDate(): string {
  return safeGet(STORAGE_KEYS.LAST_TIP_DATE, '');
}

export function setLastTipDate(date: string): void {
  safeSet(STORAGE_KEYS.LAST_TIP_DATE, date);
}

export function getLastTipId(): string {
  return safeGet(STORAGE_KEYS.LAST_TIP_ID, '');
}

export function setLastTipId(id: string): void {
  safeSet(STORAGE_KEYS.LAST_TIP_ID, id);
}

export function isOffline(): boolean {
  return !navigator.onLine;
}

export function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substr(2, 9);
}
