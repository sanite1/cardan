// Local (browser) implementation of the content repositories — the "mock".
// Seeds itself from the public site content on first run, then persists to
// localStorage. Used whenever VITE_API_URL is not set. See `store.ts` for the
// mock-vs-API selection.

import {
  projects as seedProjects,
  products as seedProducts,
} from '@/data/content';
import type {
  ProjectDoc,
  ProductDoc,
  NewsDoc,
  MessageDoc,
  Repo,
  BaseDoc,
} from './types';

const PREFIX = 'cardan:admin:';
const LATENCY = 120; // ms — fake a little network delay for realistic UX

function uid(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID();
  }
  return `id-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function delay<T>(value: T): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(value), LATENCY));
}

function read<T>(key: string): T[] | null {
  try {
    const raw = localStorage.getItem(PREFIX + key);
    return raw ? (JSON.parse(raw) as T[]) : null;
  } catch {
    return null;
  }
}

function write<T>(key: string, rows: T[]): void {
  localStorage.setItem(PREFIX + key, JSON.stringify(rows));
}

let seeded = false;
function seedOnce(): void {
  if (seeded) return;
  seeded = true;
  const t = Date.now();

  if (read('projects') === null) {
    const rows: ProjectDoc[] = seedProjects.map((p, i) => ({
      id: uid(),
      title: p.title,
      client: p.client,
      images: [...p.images],
      createdAt: t - i * 1000,
      updatedAt: t - i * 1000,
    }));
    write('projects', rows);
  }

  if (read('products') === null) {
    const rows: ProductDoc[] = seedProducts.map((p, i) => ({
      id: uid(),
      name: p.name,
      brand: p.brand,
      image: p.image,
      createdAt: t - i * 1000,
      updatedAt: t - i * 1000,
    }));
    write('products', rows);
  }

  if (read('news') === null) {
    const rows: NewsDoc[] = [
      {
        id: uid(),
        title: 'Cardan Engineering completes UPS installation for NBC',
        excerpt:
          'Our engineers delivered a full UPS system installation for the Nigerian Bottling Company, ensuring uninterrupted power for critical plant operations.',
        body: 'Cardan Engineering Limited successfully designed, supplied and commissioned a uninterruptible power supply (UPS) system for the Nigerian Bottling Company in Abuja. The project was delivered on time and to specification by our team of certified engineers.',
        image: '/images/resource/project/ups.png',
        date: '2026-05-12',
        published: true,
        createdAt: t,
        updatedAt: t,
      },
    ];
    write('news', rows);
  }

  if (read('messages') === null) {
    const rows: MessageDoc[] = [
      {
        id: uid(),
        name: 'Adaeze Okonkwo',
        email: 'a.okonkwo@example.com',
        subject: 'Generator synchronization quote',
        message:
          'Hello, we run a small bottling plant in Ogun State and need two generators synchronized with automatic load sharing. Could you send a quote and timeline?',
        handled: false,
        createdAt: t - 3600_000,
        updatedAt: t - 3600_000,
      },
      {
        id: uid(),
        name: 'Tunde Bello',
        email: 'tunde.bello@example.com',
        subject: 'Control panel maintenance',
        message:
          'We would like to schedule a maintenance visit for our control panels next month. What information do you need from us?',
        handled: true,
        createdAt: t - 2 * 86_400_000,
        updatedAt: t - 86_400_000,
      },
    ];
    write('messages', rows);
  }
}

/** Builds an async CRUD repository backed by a localStorage collection. */
function collection<T extends BaseDoc>(key: string): Repo<T> {
  return {
    async list() {
      seedOnce();
      const rows = read<T>(key) ?? [];
      return delay([...rows].sort((a, b) => b.updatedAt - a.updatedAt));
    },
    async get(id) {
      seedOnce();
      const rows = read<T>(key) ?? [];
      return delay(rows.find((r) => r.id === id) ?? null);
    },
    async create(data) {
      seedOnce();
      const rows = read<T>(key) ?? [];
      const now = Date.now();
      const doc = {
        ...(data as object),
        id: uid(),
        createdAt: now,
        updatedAt: now,
      } as T;
      write(key, [doc, ...rows]);
      return delay(doc);
    },
    async update(id, data) {
      seedOnce();
      const rows = read<T>(key) ?? [];
      const idx = rows.findIndex((r) => r.id === id);
      if (idx < 0) throw new Error('Document not found');
      const doc = { ...rows[idx], ...data, id, updatedAt: Date.now() } as T;
      rows[idx] = doc;
      write(key, rows);
      return delay(doc);
    },
    async remove(id) {
      seedOnce();
      const rows = read<T>(key) ?? [];
      write(
        key,
        rows.filter((r) => r.id !== id)
      );
      return delay(undefined as void);
    },
  };
}

export const mockRepos = {
  projects: collection<ProjectDoc>('projects'),
  products: collection<ProductDoc>('products'),
  news: collection<NewsDoc>('news'),
  messages: collection<MessageDoc>('messages'),
};
