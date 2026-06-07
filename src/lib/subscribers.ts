// Lightweight client-side subscriber capture. Stores emails in localStorage
// so first-time submissions show the welcome state and repeat visitors are
// recognized. For production-grade delivery, wire to an ESP later.

const KEY = "devereaux:subscribers";

export interface Subscriber {
  email: string;
  joinedAt: string;
  source?: string;
}

export function getSubscribers(): Subscriber[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? "[]");
  } catch {
    return [];
  }
}

export function isSubscribed(email: string): boolean {
  return getSubscribers().some((s) => s.email.toLowerCase() === email.toLowerCase());
}

export function addSubscriber(email: string, source?: string): { ok: boolean; isNew: boolean } {
  const trimmed = email.trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) return { ok: false, isNew: false };
  const list = getSubscribers();
  if (list.some((s) => s.email.toLowerCase() === trimmed.toLowerCase())) {
    return { ok: true, isNew: false };
  }
  list.push({ email: trimmed, joinedAt: new Date().toISOString(), source });
  localStorage.setItem(KEY, JSON.stringify(list));
  return { ok: true, isNew: true };
}
