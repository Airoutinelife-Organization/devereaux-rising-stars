import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Play, Sparkles, Quote } from "lucide-react";
import heroVideo from "@/assets/hero-loop.mp4.asset.json";
import headshot from "@/assets/devereaux-headshot.jpg.asset.json";
import enigma from "@/assets/devereaux-enigma.jpg.asset.json";
import bar from "@/assets/devereaux-bar.jpg.asset.json";
import gala from "@/assets/devereaux-gala.jpg.asset.json";
import cards from "@/assets/devereaux-cards.jpg.asset.json";
import { SubscribeForm } from "@/components/SubscribeForm";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "The Devereaux Enigma — Las Vegas Mentalist for Private & Corporate Events" },
      { name: "description", content: "Sophisticated mentalism and close-up magic by Devereaux. Booking private estates, galas, and luxury corporate events worldwide from Las Vegas." },
      { property: "og:title", content: "The Devereaux Enigma — Las Vegas Mentalist" },
      { property: "og:description", content: "An evening of impossible things, performed with discretion. Las Vegas. Booking worldwide." },
      { property: "og:image", content: headshot.url },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <>
      {/* ============== HERO ============== */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <video
            src={heroVideo.url}
            autoPlay
            loop
            muted
            playsInline
            poster={headshot.url}
            className="w-full h-full object-cover"
            aria-hidden
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/40" />
        </div>

        <div className="container-luxe pt-32 pb-24 relative">
          <div className="max-w-2xl animate-fade-up">
            <div className="flex items-center gap-3 mb-6">
              <span className="h-px w-10 bg-gold" />
              <span className="eyebrow">Las Vegas · Est. 2009 · Booking Worldwide</span>
            </div>
            <h1 className="font-display text-[clamp(3rem,7vw,6.5rem)] leading-[0.95] tracking-tight">
              The art of <span className="italic text-gold-gradient">impossible</span> evenings.
            </h1>
            <p className="mt-8 text-lg text-foreground/80 max-w-xl leading-relaxed">
              Devereaux is a mentalist and close-up magician for boardrooms, ballrooms, and private suites along the Strip — and the chateaux, yachts, and palaces beyond it. Where the cocktails are tall, the clients taller, and ordinary entertainment will not do.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-5">
              <Link to="/inquire" className="group bg-gold-foil px-7 py-4 text-[0.72rem] tracking-[0.3em] uppercase font-medium hover:brightness-110 transition inline-flex items-center gap-3">
                Request Availability
                <ArrowRight className="size-4 group-hover:translate-x-1 transition" />
              </Link>
              <Link to="/gallery" className="inline-flex items-center gap-2 text-foreground/85 hover:text-gold transition">
                <Play className="size-4 fill-current" />
                <span className="text-[0.72rem] tracking-[0.3em] uppercase">Watch the Reel</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="absolute bottom-6 left-0 right-0 text-center">
          <span className="eyebrow animate-shimmer">↓ Scroll to be deceived</span>
        </div>
      </section>

      {/* ============== INTRO STRIP ============== */}
      <section className="py-24 border-t border-border">
        <div className="container-luxe grid md:grid-cols-12 gap-12 items-center">
          <div className="md:col-span-5">
            <img src={enigma.url} alt="Devereaux performing close-up magic at a luxury event" className="w-full aspect-[4/3] object-cover" loading="lazy" />
          </div>
          <div className="md:col-span-7">
            <span className="eyebrow">The Devereaux Enigma</span>
            <h2 className="mt-4 font-display text-5xl md:text-6xl leading-tight">
              A quiet man with <span className="italic text-gold-gradient">very loud</span> secrets.
            </h2>
            <p className="mt-6 text-lg text-foreground/75 leading-relaxed">
              For over fifteen years, Devereaux has been the magician other magicians whisper about. He performs without smoke, without mirrors, and without the manufactured bombast of the Strip. Just you, your watch (which is no longer yours), and the slow, sophisticated unraveling of what you thought you knew.
            </p>
            <div className="mt-10 grid grid-cols-3 gap-6 border-t border-border pt-8">
              {[
                ["1,200+", "Private Engagements"],
                ["38", "Countries Performed"],
                ["6", "Languages Worked In"],
              ].map(([num, label]) => (
                <div key={label}>
                  <div className="font-display text-4xl text-gold-gradient">{num}</div>
                  <div className="mt-2 text-[0.7rem] tracking-[0.25em] uppercase text-muted-foreground">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============== REPERTOIRE ============== */}
      <section className="py-24 bg-ink/40">
        <div className="container-luxe">
          <div className="flex items-end justify-between flex-wrap gap-6 mb-14">
            <div>
              <span className="eyebrow">The Repertoire</span>
              <h2 className="mt-4 font-display text-5xl md:text-6xl">Three ways to be astonished.</h2>
            </div>
            <Link to="/experience" className="eyebrow text-gold inline-flex items-center gap-2 hover:gap-3 transition-all">
              All offerings <ArrowRight className="size-4" />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Strolling Close-Up", img: cards.url, copy: "Devereaux moves between your guests like a rumor — leaving cards in wallets, signatures in sealed envelopes, and quiet hysteria in his wake." },
              { title: "Salon Mentalism", img: gala.url, copy: "A seated, intimate experience for 12 to 60. Thirty-five minutes that your guests will misremember, retell, and exaggerate for years." },
              { title: "The Private Séance", img: bar.url, copy: "An after-hours ceremony for the most discerning hosts. By invitation, by candlelight, and entirely off the record." },
            ].map((item) => (
              <article key={item.title} className="group relative overflow-hidden border-hairline">
                <div className="aspect-[4/5] overflow-hidden">
                  <img src={item.img} alt={item.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
                <div className="absolute bottom-0 p-7">
                  <Sparkles className="size-5 text-gold mb-3" />
                  <h3 className="font-display text-3xl">{item.title}</h3>
                  <p className="mt-3 text-sm text-foreground/80 leading-relaxed">{item.copy}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ============== TESTIMONIAL ============== */}
      <section className="py-32">
        <div className="container-luxe max-w-4xl text-center">
          <Quote className="size-10 text-gold mx-auto mb-8 opacity-70" />
          <blockquote className="font-display text-3xl md:text-4xl leading-snug italic">
            "I have hosted Devereaux three times. Each evening, my guests have left convinced I am keeping a wizard on retainer. I will not be correcting them."
          </blockquote>
          <div className="mt-8 eyebrow text-muted-foreground">— Private Estate · Bel Air · 2025</div>
        </div>
      </section>

      {/* ============== JOURNAL TEASE ============== */}
      <section className="py-24 border-t border-border">
        <div className="container-luxe grid md:grid-cols-2 gap-16 items-center">
          <div>
            <span className="eyebrow">The Devereaux Journal</span>
            <h2 className="mt-4 font-display text-5xl">Dispatches on magic, theology, and AI.</h2>
            <p className="mt-5 text-foreground/75 leading-relaxed">
              Every few weeks, Devereaux publishes a short letter — a secret of the craft, a meditation on wonder, an unfashionable opinion about artificial intelligence. Subscribe to receive each one before the rest of the world reads it.
            </p>
            <div className="mt-8">
              <SubscribeForm source="homepage" />
            </div>
          </div>
          <Link to="/blog" className="group block">
            <div className="border-hairline p-10 hover:bg-ink/40 transition-colors">
              <span className="eyebrow text-gold">Latest Dispatch</span>
              <h3 className="mt-4 font-display text-3xl group-hover:text-gold-gradient transition">The Cathedral & The Card Trick</h3>
              <p className="mt-4 text-sm text-foreground/70 leading-relaxed">On wonder, the sacred, and why a forced selection from a 52-card deck still makes grown CEOs gasp.</p>
              <span className="mt-6 inline-flex items-center gap-2 text-gold eyebrow">Read the dispatch <ArrowRight className="size-4" /></span>
            </div>
          </Link>
        </div>
      </section>
    </>
  );
}
