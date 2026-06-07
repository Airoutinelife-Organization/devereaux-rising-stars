import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { Trash2, Edit3, LogOut, Plus, Eye } from "lucide-react";
import {
  type Post,
  defaultPosts,
  getAllPosts,
  loadLocalPosts,
  deleteLocalPost,
  upsertLocalPost,
  slugify,
  estimateReadMinutes,
  listPostNotifications,
} from "@/lib/posts";
import { getSubscribers } from "@/lib/subscribers";

// Simple, client-side gate. Change this passphrase any time —
// it never leaves the browser and there is no server check.
const PASSPHRASE = "abracadabra";
const SESSION_KEY = "devereaux.admin.session.v1";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Admin — The Devereaux Journal" },
      { name: "robots", content: "noindex,nofollow" },
    ],
  }),
  component: AdminPage,
});

const CATEGORIES: Post["category"][] = ["Magic", "Theology", "AI", "Mentalism"];

function AdminPage() {
  const [authed, setAuthed] = useState(false);
  const [pass, setPass] = useState("");

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.sessionStorage.getItem(SESSION_KEY) === "1") setAuthed(true);
  }, []);

  const onLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (pass === PASSPHRASE) {
      window.sessionStorage.setItem(SESSION_KEY, "1");
      setAuthed(true);
      toast.success("Welcome back, Devereaux.");
    } else {
      toast.error("Incorrect passphrase.");
    }
  };

  if (!authed) {
    return (
      <section className="pt-40 pb-32">
        <div className="container-luxe max-w-md">
          <span className="eyebrow">Private</span>
          <h1 className="mt-4 font-display text-5xl">The Study</h1>
          <p className="mt-4 text-foreground/70 text-sm">Enter the passphrase to compose a new dispatch.</p>
          <form onSubmit={onLogin} className="mt-8 space-y-4">
            <input
              type="password"
              value={pass}
              onChange={(e) => setPass(e.target.value)}
              placeholder="Passphrase"
              className="w-full bg-ink/60 border border-border focus:border-gold outline-none px-4 py-3 text-sm transition-colors"
              autoFocus
            />
            <button type="submit" className="w-full bg-gold-foil px-6 py-3 text-[0.7rem] tracking-[0.28em] uppercase font-medium hover:brightness-110 transition">
              Enter the Study
            </button>
          </form>
        </div>
      </section>
    );
  }

  return <AdminConsole onLogout={() => { window.sessionStorage.removeItem(SESSION_KEY); setAuthed(false); }} />;
}

function AdminConsole({ onLogout }: { onLogout: () => void }) {
  const [tick, setTick] = useState(0);
  const refresh = () => setTick((t) => t + 1);

  const all = useMemo(() => getAllPosts(), [tick]);
  const local = useMemo(() => loadLocalPosts(), [tick]);
  const subs = useMemo(() => getSubscribers(), [tick]);
  const notifs = useMemo(() => listPostNotifications(), [tick]);

  const [editing, setEditing] = useState<Post | null>(null);

  return (
    <section className="pt-32 pb-24">
      <div className="container-luxe max-w-6xl">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <span className="eyebrow">The Study</span>
            <h1 className="mt-2 font-display text-4xl">Compose & Publish</h1>
          </div>
          <div className="flex gap-3">
            <Link to="/blog" className="border-hairline px-4 py-2.5 text-[0.7rem] tracking-[0.28em] uppercase hover:bg-ink/40 inline-flex items-center gap-2">
              <Eye className="size-3.5" /> View Journal
            </Link>
            <button onClick={onLogout} className="border-hairline px-4 py-2.5 text-[0.7rem] tracking-[0.28em] uppercase hover:bg-ink/40 inline-flex items-center gap-2">
              <LogOut className="size-3.5" /> Sign out
            </button>
          </div>
        </div>

        <div className="mt-8 grid md:grid-cols-3 gap-4">
          <Stat label="Total Posts" value={all.length} />
          <Stat label="Subscribers" value={subs.length} />
          <Stat label="Dispatches Sent" value={notifs.length} />
        </div>

        <div className="mt-12 grid lg:grid-cols-[1.2fr_1fr] gap-10">
          <Editor key={editing?.slug ?? "new"} initial={editing} onSaved={() => { setEditing(null); refresh(); }} onCancel={() => setEditing(null)} />

          <div>
            <h2 className="font-display text-2xl">Your Posts</h2>
            <p className="mt-1 text-xs text-muted-foreground">Posts you write live in this browser. Default posts can't be edited here.</p>
            <div className="mt-5 space-y-3">
              {local.length === 0 && (
                <p className="text-sm text-foreground/60 italic">No drafts yet. Write your first dispatch.</p>
              )}
              {local.map((p) => (
                <div key={p.slug} className="border-hairline p-4 flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="eyebrow text-gold text-[0.6rem]">{p.category}</div>
                    <div className="mt-1 font-display text-lg truncate">{p.title}</div>
                    <div className="mt-1 text-xs text-muted-foreground">{new Date(p.date).toLocaleDateString()}</div>
                  </div>
                  <div className="flex gap-1 shrink-0">
                    <button onClick={() => setEditing(p)} className="p-2 hover:text-gold" title="Edit"><Edit3 className="size-4" /></button>
                    <button
                      onClick={() => { if (confirm(`Delete "${p.title}"?`)) { deleteLocalPost(p.slug); refresh(); toast.success("Deleted."); } }}
                      className="p-2 hover:text-red-400" title="Delete"
                    ><Trash2 className="size-4" /></button>
                  </div>
                </div>
              ))}
            </div>

            <h2 className="mt-12 font-display text-2xl">Default Library</h2>
            <ul className="mt-4 space-y-1.5 text-sm text-foreground/70">
              {defaultPosts.map((p) => (
                <li key={p.slug} className="flex justify-between gap-3">
                  <span className="truncate">{p.title}</span>
                  <span className="eyebrow text-[0.55rem]">{p.category}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="border-hairline p-5">
      <div className="eyebrow text-muted-foreground">{label}</div>
      <div className="mt-2 font-display text-4xl text-gold-gradient">{value}</div>
    </div>
  );
}

function Editor({ initial, onSaved, onCancel }: { initial: Post | null; onSaved: () => void; onCancel: () => void }) {
  const [title, setTitle] = useState(initial?.title ?? "");
  const [excerpt, setExcerpt] = useState(initial?.excerpt ?? "");
  const [category, setCategory] = useState<Post["category"]>(initial?.category ?? "Magic");
  const [body, setBody] = useState(initial?.body.join("\n\n") ?? "");
  const [date, setDate] = useState(initial?.date ?? new Date().toISOString().slice(0, 10));
  const [customSlug, setCustomSlug] = useState(initial?.slug ?? "");

  const navigate = useNavigate();

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !body.trim() || !excerpt.trim()) {
      toast.error("Title, excerpt, and body are required.");
      return;
    }
    const paragraphs = body.split(/\n{2,}/).map((p) => p.trim()).filter(Boolean);
    const slug = (customSlug || slugify(title)).trim() || slugify(title);
    const post: Post = {
      slug,
      title: title.trim(),
      excerpt: excerpt.trim(),
      category,
      date,
      readMinutes: estimateReadMinutes(paragraphs),
      body: paragraphs,
    };
    upsertLocalPost(post);
    const subs = getSubscribers();
    toast.success(
      subs.length > 0
        ? `Published. ${subs.length} subscriber${subs.length === 1 ? "" : "s"} queued.`
        : "Published.",
    );
    onSaved();
  };

  return (
    <form onSubmit={onSubmit} className="border-hairline p-6 md:p-8 space-y-5">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-2xl flex items-center gap-2">
          {initial ? <><Edit3 className="size-4 text-gold" /> Edit Post</> : <><Plus className="size-4 text-gold" /> New Dispatch</>}
        </h2>
        {initial && (
          <button type="button" onClick={onCancel} className="text-[0.65rem] tracking-[0.25em] uppercase text-muted-foreground hover:text-gold">Cancel</button>
        )}
      </div>

      <Field label="Title">
        <input value={title} onChange={(e) => setTitle(e.target.value)} className="w-full bg-ink/60 border border-border focus:border-gold outline-none px-3 py-2.5 text-sm font-serif" />
      </Field>

      <div className="grid sm:grid-cols-3 gap-4">
        <Field label="Category">
          <select value={category} onChange={(e) => setCategory(e.target.value as Post["category"])} className="w-full bg-ink/60 border border-border focus:border-gold outline-none px-3 py-2.5 text-sm">
            {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </Field>
        <Field label="Date">
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="w-full bg-ink/60 border border-border focus:border-gold outline-none px-3 py-2.5 text-sm" />
        </Field>
        <Field label="Slug (optional)">
          <input value={customSlug} onChange={(e) => setCustomSlug(e.target.value)} placeholder={slugify(title) || "auto"} className="w-full bg-ink/60 border border-border focus:border-gold outline-none px-3 py-2.5 text-sm" />
        </Field>
      </div>

      <Field label="Excerpt" hint="A single sentence that previews the piece.">
        <textarea value={excerpt} onChange={(e) => setExcerpt(e.target.value)} rows={2} className="w-full bg-ink/60 border border-border focus:border-gold outline-none px-3 py-2.5 text-sm font-serif" />
      </Field>

      <Field label="Body" hint="Separate paragraphs with a blank line.">
        <textarea value={body} onChange={(e) => setBody(e.target.value)} rows={14} className="w-full bg-ink/60 border border-border focus:border-gold outline-none px-3 py-3 text-sm font-serif leading-relaxed" />
      </Field>

      <div className="flex gap-3 pt-2">
        <button type="submit" className="bg-gold-foil px-6 py-3 text-[0.7rem] tracking-[0.28em] uppercase font-medium hover:brightness-110 transition">
          {initial ? "Save Changes" : "Publish"}
        </button>
        {!initial && (
          <button
            type="button"
            onClick={() => { onSubmit({ preventDefault: () => {} } as React.FormEvent); setTimeout(() => navigate({ to: "/blog/$slug", params: { slug: (customSlug || slugify(title)) } }), 100); }}
            className="border-hairline px-6 py-3 text-[0.7rem] tracking-[0.28em] uppercase hover:bg-ink/40"
          >
            Publish & Preview
          </button>
        )}
      </div>
    </form>
  );
}

function Field({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <div className="eyebrow mb-2">{label}</div>
      {children}
      {hint && <div className="mt-1.5 text-[0.7rem] text-muted-foreground">{hint}</div>}
    </label>
  );
}
