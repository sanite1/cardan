// Public entry for the content data layer. Selects the real API client when
// VITE_API_URL is configured, otherwise the in-browser mock. Everything else in
// the app imports the repos from here and never needs to know which is active.

import { mockRepos } from './localStore';
import {
  apiRepos,
  apiUpload,
  apiSendContact,
  isApiMode,
  type ContactPayload,
} from './api';

const repos = isApiMode ? apiRepos : mockRepos;

export const projectsRepo = repos.projects;
export const productsRepo = repos.products;
export const newsRepo = repos.news;
export const messagesRepo = repos.messages;

export { isApiMode };
export type { ContactPayload };

/**
 * Sends a contact-form message. In API mode it POSTs to the backend (which
 * emails the company + a confirmation to the sender). Returns `true` when sent
 * via the API, or `false` in mock mode — the caller falls back to a `mailto:`.
 */
export async function submitContact(payload: ContactPayload): Promise<boolean> {
  if (!isApiMode) return false;
  await apiSendContact(payload);
  return true;
}

/**
 * Persists an uploaded image and returns a URL/string to store on a document.
 * In API mode this uploads to Cloudinary via the backend; in mock mode it
 * inlines the file as a base64 data URL so the prototype works offline.
 */
export async function uploadImage(file: File): Promise<string> {
  if (isApiMode) return apiUpload(file);
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}
