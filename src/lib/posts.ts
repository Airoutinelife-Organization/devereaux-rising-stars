export interface Post {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  category: "Magic" | "Theology" | "AI" | "Mentalism";
  readMinutes: number;
  body: string[];
}

export const defaultPosts: Post[] = [
  {
    slug: "the-cathedral-and-the-card-trick",
    title: "The Cathedral & The Card Trick",
    excerpt: "On wonder, the sacred, and why a forced selection from a 52-card deck still makes grown CEOs gasp.",
    date: "2026-05-22",
    category: "Theology",
    readMinutes: 7,
    body: [
      "Augustine wrote that wonder is the seed of all genuine knowledge. He didn't mean parlor tricks — but he might as well have.",
      "Every illusion I perform is, in a small way, a liturgy. There is a sacred geometry to misdirection: attention drawn one way so that the impossible can quietly arrive from another.",
      "We live in an age that prides itself on explanation. The trick reminds us, gently, that explanation is not the same as understanding — and that mystery is not the enemy of intelligence. It is its companion.",
    ],
  },
  {
    slug: "ai-the-newest-old-magician",
    title: "AI, The Newest Old Magician",
    excerpt: "Large language models are doing what mentalists have done for a century: cold reading at industrial scale.",
    date: "2026-04-14",
    category: "AI",
    readMinutes: 6,
    body: [
      "When a mentalist 'reads' a spectator, he is not reading minds. He is reading statistics — the soft probabilities of human behavior, body language, demographics, and hesitation.",
      "Large language models do the same thing, only across a corpus of trillions of tokens. The astonishment a guest feels at my table is the same astonishment a developer feels the first time GPT finishes their sentence.",
      "The trick is not in the technology. It never was. The trick is in our willingness to be amazed.",
    ],
  },
  {
    slug: "the-vegas-tell",
    title: "The Vegas Tell",
    excerpt: "How a billionaire's chosen drink reveals more than any deck of cards ever could.",
    date: "2026-03-02",
    category: "Mentalism",
    readMinutes: 5,
    body: [
      "I have performed for hedge fund managers, monarchs, and one or two people whose names I am contractually forbidden to mention.",
      "What they order at the bar — and how they order it — tells me more than any palmed card ever will. The drink is the confession. The wallet is the prayer book.",
      "Mentalism, properly understood, is applied empathy with a twist of theater.",
    ],
  },
  {
    slug: "miracles-and-machines",
    title: "Miracles & Machines",
    excerpt: "A short meditation on Aquinas, neural networks, and the long tradition of inexplicable things.",
    date: "2026-01-30",
    category: "Theology",
    readMinutes: 8,
    body: [
      "Thomas Aquinas argued that a true miracle is something that exceeds the entire created order. Not a violation of nature, but a moment when nature reveals it was always larger than we thought.",
      "I think about that every time a guest watches their signed card emerge from a sealed envelope she has been holding the entire time.",
      "It is not a miracle. But it is a small rehearsal for one.",
    ],
  },
];

const LS_KEY = "devereaux.journal.posts.v1";

export function loadLocalPosts(): Post[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(LS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as Post[]) : [];
  } catch {
    return [];
  }
}

export function saveLocalPosts(list: Post[]) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(LS_KEY, JSON.stringify(list));
}

export function slugify(s: string): string {
  return s
    .toLowerCase()
    .trim()
    .replace(/['"]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

export function estimateReadMinutes(body: string[]): number {
  const words = body.join(" ").split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

export function getAllPosts(): Post[] {
  const local = loadLocalPosts();
  const all = [...local, ...defaultPosts.filter((d) => !local.some((l) => l.slug === d.slug))];
  return all.sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPost(slug: string): Post | undefined {
  return getAllPosts().find((p) => p.slug === slug);
}

export function upsertLocalPost(post: Post) {
  const local = loadLocalPosts();
  const idx = local.findIndex((p) => p.slug === post.slug);
  if (idx >= 0) local[idx] = post;
  else local.unshift(post);
  saveLocalPosts(local);
  notifySubscribersOfNewPost(post);
}

export function deleteLocalPost(slug: string) {
  saveLocalPosts(loadLocalPosts().filter((p) => p.slug !== slug));
}

// Backwards compat — anything still importing `posts` gets the default set
// (server-side render). Client components should call getAllPosts().
export const posts = defaultPosts;

// Lightweight in-app notification queue. When Devereaux publishes a post,
// every locally-tracked subscriber gets an entry queued — surfaced to the
// user the next time they visit (e.g. via toast on the blog index).
import { listSubscribers } from "./subscribers";

const NOTIF_KEY = "devereaux.journal.notifications.v1";

interface PostNotification {
  slug: string;
  title: string;
  date: string;
  notifiedAt: string;
  recipientCount: number;
}

function notifySubscribersOfNewPost(post: Post) {
  if (typeof window === "undefined") return;
  try {
    const subs = listSubscribers();
    const existing: PostNotification[] = JSON.parse(
      window.localStorage.getItem(NOTIF_KEY) || "[]",
    );
    existing.unshift({
      slug: post.slug,
      title: post.title,
      date: post.date,
      notifiedAt: new Date().toISOString(),
      recipientCount: subs.length,
    });
    window.localStorage.setItem(NOTIF_KEY, JSON.stringify(existing.slice(0, 50)));
  } catch {
    /* no-op */
  }
}

export function listPostNotifications(): PostNotification[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(window.localStorage.getItem(NOTIF_KEY) || "[]");
  } catch {
    return [];
  }
}
