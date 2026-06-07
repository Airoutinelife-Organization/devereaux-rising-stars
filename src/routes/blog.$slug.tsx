import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowLeft, Clock } from "lucide-react";
import { getAllPosts, getPost, defaultPosts, type Post } from "@/lib/posts";
import { SubscribeForm } from "@/components/SubscribeForm";
import headshot from "@/assets/devereaux-headshot.jpg.asset.json";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    // Default posts are SSR-resolvable. Posts authored in the admin live in
    // the browser, so for those we render a client-side fallback below.
    const post = defaultPosts.find((p) => p.slug === params.slug) ?? null;
    return { post, slug: params.slug };
  },
  head: ({ loaderData }) => {
    const p = loaderData?.post;
    if (!p) return { meta: [{ title: "Journal — Devereaux" }] };
    return {
      meta: [
        { title: `${p.title} — The Devereaux Journal` },
        { name: "description", content: p.excerpt },
        { property: "og:type", content: "article" },
        { property: "og:title", content: p.title },
        { property: "og:description", content: p.excerpt },
        { property: "og:image", content: headshot.url },
        { property: "og:url", content: `/blog/${p.slug}` },
        { property: "article:published_time", content: p.date },
        { property: "article:section", content: p.category },
      ],
      links: [{ rel: "canonical", href: `/blog/${p.slug}` }],
      scripts: [{
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Article",
          headline: p.title,
          description: p.excerpt,
          author: { "@type": "Person", name: "Devereaux" },
          datePublished: p.date,
          image: headshot.url,
        }),
      }],
    };
  },
  component: PostPage,
  notFoundComponent: () => <NotFoundView />,
  errorComponent: ({ error }) => <div className="pt-40 container-luxe">{error.message}</div>,
});

function PostPage() {
  const { post: ssrPost, slug } = Route.useLoaderData();
  const [post, setPost] = useState<Post | null>(ssrPost);
  const [resolved, setResolved] = useState(!!ssrPost);

  useEffect(() => {
    const found = getPost(slug) ?? null;
    setPost(found);
    setResolved(true);
  }, [slug]);

  if (!resolved) return null;
  if (!post) return <NotFoundView />;

  const others = (typeof window !== "undefined" ? getPost.toString && [] : [])
  const allOthers = (post ? (require_others(slug)) : []);

  return (
    <>
      <article className="pt-40 pb-24">
        <div className="container-luxe max-w-3xl">
          <Link to="/blog" className="inline-flex items-center gap-2 eyebrow text-muted-foreground hover:text-gold mb-10">
            <ArrowLeft className="size-3" /> Back to Journal
          </Link>
          <span className="eyebrow text-gold">{post.category}</span>
          <h1 className="mt-4 font-display text-5xl md:text-6xl leading-[1.02]">{post.title}</h1>
          <div className="mt-6 flex items-center gap-5 text-xs tracking-widest uppercase text-muted-foreground">
            <span>{new Date(post.date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}</span>
            <span className="flex items-center gap-1.5"><Clock className="size-3" /> {post.readMinutes} min</span>
          </div>

          <div className="mt-12 prose-luxe space-y-7 text-lg leading-[1.8] text-foreground/85 font-serif">
            {post.body.map((para: string, i: number) => (
              <p key={i} className={i === 0 ? "first-letter:font-display first-letter:text-6xl first-letter:float-left first-letter:mr-3 first-letter:leading-none first-letter:text-gold-gradient" : ""}>
                {para}
              </p>
            ))}
          </div>
        </div>
      </article>

      <section className="py-20 border-t border-border bg-ink/40">
        <div className="container-luxe max-w-2xl text-center">
          <span className="eyebrow">Subscribe</span>
          <h2 className="mt-3 font-display text-3xl">Receive the next dispatch.</h2>
          <p className="mt-3 text-sm text-foreground/70">Leave your email and you'll be notified the moment Devereaux publishes again. No noise, no resale, only the occasional secret.</p>
          <div className="mt-7"><SubscribeForm source={`post-${post.slug}`} /></div>
        </div>
      </section>

      <section className="py-20">
        <div className="container-luxe">
          <span className="eyebrow">Continue Reading</span>
          <div className="mt-6 grid md:grid-cols-2 gap-6">
            {allOthers.map((p) => (
              <Link key={p.slug} to="/blog/$slug" params={{ slug: p.slug }} className="group border-hairline p-8 hover:bg-ink/40 transition">
                <span className="eyebrow text-gold">{p.category}</span>
                <h3 className="mt-3 font-display text-2xl group-hover:text-gold-gradient transition">{p.title}</h3>
                <p className="mt-3 text-sm text-foreground/70">{p.excerpt}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function require_others(slug: string): Post[] {
  if (typeof window === "undefined") return defaultPosts.filter((p) => p.slug !== slug).slice(0, 2);
  // dynamic import-free read
  const { getAllPosts } = require("@/lib/posts");
  return (getAllPosts() as Post[]).filter((p) => p.slug !== slug).slice(0, 2);
}

function NotFoundView() {
  return (
    <section className="pt-40 pb-32 container-luxe max-w-2xl text-center">
      <span className="eyebrow">Lost in the Mist</span>
      <h1 className="mt-4 font-display text-5xl">This dispatch has vanished.</h1>
      <p className="mt-4 text-foreground/70">The article you're looking for couldn't be found.</p>
      <Link to="/blog" className="inline-block mt-8 bg-gold-foil px-6 py-3 text-[0.7rem] tracking-[0.28em] uppercase">Return to the Journal</Link>
    </section>
  );
}
