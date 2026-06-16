// Document shapes for admin-managed content. These intentionally mirror the
// public `data/content.ts` shapes plus persistence metadata (id/timestamps), so
// a real MongoDB-backed API can return the same documents with no UI changes.

export type Brand = 'Alfanar' | 'Transdelta' | 'Others';

export interface BaseDoc {
  id: string;
  createdAt: number;
  updatedAt: number;
}

export interface ProjectDoc extends BaseDoc {
  title: string;
  client: string;
  images: string[];
}

export interface ProductDoc extends BaseDoc {
  name: string;
  brand: Brand;
  image: string;
}

export interface NewsDoc extends BaseDoc {
  title: string;
  excerpt: string;
  body: string;
  image: string;
  date: string; // ISO date (YYYY-MM-DD)
  published: boolean;
}

export interface MessageDoc extends BaseDoc {
  name: string;
  email: string;
  subject: string;
  message: string;
  handled: boolean;
  reply?: string;
}

export type NewInput<T extends BaseDoc> = Omit<T, keyof BaseDoc>;

/** CRUD contract every collection implements. A future API client satisfies
 *  this same interface, so swapping localStorage for fetch() is a one-file change. */
export interface Repo<T extends BaseDoc> {
  list(): Promise<T[]>;
  get(id: string): Promise<T | null>;
  create(data: NewInput<T>): Promise<T>;
  update(id: string, data: Partial<NewInput<T>>): Promise<T>;
  remove(id: string): Promise<void>;
}
