import { createFileRoute } from "@tanstack/react-router";
import { Film, BookOpen, Music, Image as ImageIcon, Quote, ExternalLink } from "lucide-react";
import { curiosities, type CuriosityKind } from "@/lib/curiosities";
import cigar from "@/assets/devereaux-cigar.jpg.asset.json";

export const Route = createFileRoute("/curiosity")({
  head: () => ({
    meta: [
      { title: "Curiosity Corner — Devereaux's Recommended Wonders" },
      { name: "description", content: "A rotating cabinet of things Devereaux finds wonderful: videos, articles, music, and unfashionable opinions. Updated whenever something extraordinary crosses his desk." },
      { property: "og:title", content: "The Curiosity Corner of Devereaux" },
      { property: "og:description", content: "Videos, articles, music, and miracles worth your attention." },
      { property: "og:image", content: cigar.url },
      { property: "og:url", content: "/curiosity" },
    ],
    links: [{ rel: "canonical", href: "/curiosity" }],
  }),
  component: Curiosity,
});

const iconFor: Record<CuriosityKind, React.ComponentType<{ className?: string }>> = {
  video: Film, article: BookOpen, music: Music, image: ImageIcon, quote: Quote,
};

function Curiosity() {
  return (
    <>
      <section className="pt-40 pb-16">
        <div className="container-luxe max-w-4xl">
          <span className="eyebrow">Curiosity Corner</span>
          <h1 className="mt-5 font-display text-6xl md:text-7xl leading-[0.95]">
            A cabinet of <span className="italic text-gold-gradient">wonders</span>.
          </h1>
          <p className="mt-7 text-lg text-foreground/75 max-w-2xl leading-relaxed">
            Things Devereaux has been thinking about, watching, listening to, or trying to make sense of. Updated whenever something extraordinary crosses his desk — which is more often than you'd think.
          </p>
        </div>
      </section>

      <section className="pb-32">
        <div className="container-luxe">
          <div className="columns-1 md:columns-2 lg:columns-3 gap-6 [column-fill:_balance]">
            {curiosities.map((c, i) => {
              const Icon = iconFor[c.kind];
              return (
                <article key={i} className="mb-6 break-inside-avoid border-hairline p-7 bg-ink/40 hover:bg-ink/60 transition group">
                  <div className="flex items-center gap-3 mb-4">
                    <Icon className="size-4 text-gold" />
                    <span className="eyebrow text-gold">{c.kind}</span>
                    <span className="ml-auto text-[0.65rem] tracking-widest uppercase text-muted-foreground">
                      {new Date(c.added).toLocaleDateString("en-US", { month: "short", year: "numeric", timeZone: "UTC" })}
                    </span>
                  </div>
                  <h3 className="font-display text-2xl leading-snug">{c.title}</h3>
                  <div className="mt-1 text-xs text-muted-foreground italic">{c.source}</div>
                  <p className="mt-4 text-sm text-foreground/80 leading-relaxed">{c.note}</p>
                  {c.href && (
                    <a href={c.href} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 eyebrow text-gold hover:gap-3 transition-all">
                      Open <ExternalLink className="size-3" />
                    </a>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
