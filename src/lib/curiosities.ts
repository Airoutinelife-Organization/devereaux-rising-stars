export type CuriosityKind = "video" | "article" | "music" | "image" | "quote";

export interface Curiosity {
  kind: CuriosityKind;
  title: string;
  source: string;
  href?: string;
  note: string;
  added: string;
}

export const curiosities: Curiosity[] = [
  { kind: "quote", title: "Arthur C. Clarke's Third Law", source: "Profiles of the Future, 1973", note: "Any sufficiently advanced technology is indistinguishable from magic. He was talking about satellites. I am talking about cards.", added: "2026-05-30" },
  { kind: "video", title: "Tommy Wonder — The Ring on the Wand", source: "Visions of Wonder", href: "https://www.youtube.com/results?search_query=tommy+wonder+ring+on+wand", note: "Still, after 30 years, the most elegant piece of close-up magic ever filmed.", added: "2026-05-12" },
  { kind: "article", title: "On the Theology of the Impossible", source: "First Things", href: "https://www.firstthings.com", note: "An old essay I keep returning to whenever someone asks me if magic is 'evil'. It is not. It is a memory of Eden.", added: "2026-04-28" },
  { kind: "music", title: "Arvo Pärt — Spiegel im Spiegel", source: "ECM Records", href: "https://open.spotify.com/track/0FBgkjkVgQR3WnRwAErpOf", note: "The piece I listen to before every performance. It teaches stillness, which is half of mentalism.", added: "2026-04-10" },
  { kind: "image", title: "The Magic Circle Library", source: "London", note: "A photograph I keep on my desk. Every secret of the craft, behind one polished door.", added: "2026-03-18" },
  { kind: "video", title: "Derren Brown — The System", source: "Channel 4", href: "https://www.youtube.com/results?search_query=derren+brown+the+system", note: "The cleanest demonstration of statistical 'miracles' ever televised. A masterclass.", added: "2026-02-22" },
  { kind: "article", title: "GPT-4 Predicted My Spectator's Birthday", source: "Personal notebook", note: "Not really. But the cold-reading prompt I wrote got within two weeks 60% of the time. Mentalists, take notes.", added: "2026-01-09" },
  { kind: "quote", title: "Robert-Houdin", source: "Comment on devient sorcier", note: "A magician is an actor playing the part of a magician. Everything else is just plumbing.", added: "2025-12-14" },
];
