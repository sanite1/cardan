// Public entry for the content data layer. Selects the real API client when
// VITE_API_URL is configured, otherwise the in-browser mock. Everything else in
// the app imports the repos from here and never needs to know which is active.

import { mockRepos } from './localStore';
import {
  apiRepos,
  apiUpload,
  apiSendContact,
  apiReplyMessage,
  isApiMode,
  type ContactPayload,
} from './api';
import type { MessageDoc } from './types';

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
 * Replies to a contact message. In API mode the backend emails the sender from
 * the company address and records the reply; in mock mode it just stores the
 * reply locally and marks the message handled (no email is sent offline).
 */
export async function sendMessageReply(
  id: string,
  reply: string
): Promise<MessageDoc> {
  if (isApiMode) return apiReplyMessage(id, reply);
  return mockRepos.messages.update(id, { handled: true, reply });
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
