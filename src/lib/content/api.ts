// Real backend client — talks to cardaneng-backend. Satisfies the same
// `Repo<T>` interface as the mock, so swapping is transparent to the UI.

import type {
  Repo,
  BaseDoc,
  ProjectDoc,
  ProductDoc,
  NewsDoc,
  MessageDoc,
} from './types';

const API_URL = import.meta.env.VITE_API_URL?.replace(/\/$/, '');

/** True when a backend URL is configured; drives mock-vs-API selection. */
export const isApiMode = Boolean(API_URL);

const TOKEN_KEY = 'cardan:admin:token';

export function getToken(): string | null {
  try {
    return localStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
}
export function setToken(token: string): void {
  localStorage.setItem(TOKEN_KEY, token);
}
export function clearToken(): void {
  localStorage.removeItem(TOKEN_KEY);
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = getToken();
  const isForm = options.body instanceof FormData;
  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      ...(options.body && !isForm
        ? { 'Content-Type': 'application/json' }
        : {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });
  if (!res.ok) {
    const data = (await res.json().catch(() => ({}))) as { error?: string };
    throw new Error(data.error || `Request failed (${res.status})`);
  }
  if (res.status === 204) return undefined as T;
  return (await res.json()) as T;
}

function apiRepo<T extends BaseDoc>(resource: string): Repo<T> {
  const base = `/api/${resource}`;
  return {
    list: () => request<T[]>(base),
    get: (id) => request<T | null>(`${base}/${id}`),
    create: (data) =>
      request<T>(base, { method: 'POST', body: JSON.stringify(data) }),
    update: (id, data) =>
      request<T>(`${base}/${id}`, {
        method: 'PUT',
        body: JSON.stringify(data),
      }),
    remove: (id) => request<void>(`${base}/${id}`, { method: 'DELETE' }),
  };
}

export const apiRepos = {
  projects: apiRepo<ProjectDoc>('projects'),
  products: apiRepo<ProductDoc>('products'),
  news: apiRepo<NewsDoc>('news'),
  messages: apiRepo<MessageDoc>('messages'),
};

/** Authenticates against the backend; stores and returns the JWT, or null. */
export async function apiLogin(
  username: string,
  password: string
): Promise<string | null> {
  try {
    const { token } = await request<{ token: string }>('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ username, password }),
    });
    setToken(token);
    return token;
  } catch {
    return null;
  }
}

export type ContactPayload = {
  name: string;
  email: string;
  subject?: string;
  message: string;
  /** Honeypot — must stay empty for real users. */
  website?: string;
  /** Cloudflare Turnstile token, when CAPTCHA is enabled. */
  turnstileToken?: string;
};

/** Submits a contact-form message to the backend (which emails the company and
 *  confirms to the sender). Public — no auth header needed. */
export async function apiSendContact(payload: ContactPayload): Promise<void> {
  await request<{ ok: boolean }>('/api/contact', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

/** Emails a reply to a contact message from the company address and records it. */
export async function apiReplyMessage(
  id: string,
  reply: string
): Promise<MessageDoc> {
  return request<MessageDoc>(`/api/messages/${id}/reply`, {
    method: 'POST',
    body: JSON.stringify({ reply }),
  });
}

/** Uploads an image file to Cloudinary (via the backend) and returns its URL. */
export async function apiUpload(file: File): Promise<string> {
  const form = new FormData();
  form.append('file', file);
  const { url } = await request<{ url: string }>('/api/uploads', {
    method: 'POST',
    body: form,
  });
  return url;
}
