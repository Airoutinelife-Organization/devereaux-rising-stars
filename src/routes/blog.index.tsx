import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowRight, Clock } from "lucide-react";
import { defaultPosts, getAllPosts, type Post } from "@/lib/posts";
import { SubscribeForm } from "@/components/SubscribeForm";
import headshot from "@/assets/devereaux-headshot.jpg.asset.json";

export const Route = createFileRoute("/blog/")({
  head: () => ({
    meta: [
      { title: "The Journal — Devereaux on Magic, Theology & AI" },
      { name: "description", content: "Dispatches from Devereaux on the sacred mechanics of magic, the theology of wonder, and what AI is quietly learning from mentalists." },
      { property: "og:title", content: "The Devereaux Journal" },
      { property: "og:description", content: "Magic, theology, and AI — secrets shared from the magician's table." },
      { property: "og:image", content: headshot.url },
      { property: "og:url", content: "/blog" },
    ],
    links: [{ rel: "canonical", href: "/blog" }],
  }),
  component: Blog,
});

function Blog() {
  const [posts, setPosts] = useState<Post[]>(defaultPosts);
  useEffect(() => { setPosts(getAllPosts()); }, []);
  const [featured, ...rest] = posts;
  return (
    <>
      <section className="pt-40 pb-16">
        <div className="container-luxe max-w-4xl">
          <span className="eyebrow">The Journal</span>
          <h1 className="mt-5 font-display text-6xl md:text-7xl leading-[0.95]">
            Secrets, <span className="italic text-gold-gradient">scriptures</span>, and silicon.
          </h1>
          <p className="mt-7 text-lg text-foreground/75 max-w-2xl leading-relaxed">
            Devereaux's irregular dispatches at the intersection of magic, theology, and artificial intelligence. Subscribe and receive each new piece by email — quietly, without spam, and never more than twice a month.
          </p>
          <div className="mt-8 max-w-xl">
            <SubscribeForm source="blog-index" />
          </div>
        </div>
      </section>

      <section className="pb-12">
        <div className="container-luxe">
          <Link to="/blog/$slug" params={{ slug: featured.slug }} className="group block border-hairline overflow-hidden">
            <div className="grid md:grid-cols-2">
              <div className="aspect-[4/3] md:aspect-auto overflow-hidden">
                <img src={headshot.url} alt={featured.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div className="p-10 md:p-14 flex flex-col justify-center">
                <span className="eyebrow text-gold">{featured.category} · Featured</span>
                <h2 className="mt-4 font-display text-4xl md:text-5xl group-hover:text-gold-gradient transition">{featured.title}</h2>
                <p className="mt-5 text-foreground/75 leading-relaxed">{featured.excerpt}</p>
                <div className="mt-6 flex items-center gap-4 text-xs text-muted-foreground tracking-widest uppercase">
                  <span>{new Date(featured.date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" })}</span>
                  <span className="flex items-center gap-1.5"><Clock className="size-3" />{featured.readMinutes} min</span>
                </div>
              </div>
            </div>
          </Link>
        </div>
      </section>

      <section className="pb-32">
        <div className="container-luxe grid md:grid-cols-3 gap-8">
          {rest.map((p) => (
            <Link key={p.slug} to="/blog/$slug" params={{ slug: p.slug }} className="group block border-hairline p-8 hover:bg-ink/40 transition">
              <span className="eyebrow text-gold">{p.category}</span>
              <h3 className="mt-3 font-display text-2xl leading-snug group-hover:text-gold-gradient transition">{p.title}</h3>
              <p className="mt-3 text-sm text-foreground/70 leading-relaxed">{p.excerpt}</p>
              <div className="mt-6 flex items-center justify-between text-xs text-muted-foreground tracking-widest uppercase">
                <span>{new Date(p.date).toLocaleDateString("en-US", { month: "short", year: "numeric" })}</span>
                <ArrowRight className="size-4 text-gold group-hover:translate-x-1 transition" />
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
