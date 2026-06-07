import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import headshot from "@/assets/devereaux-headshot.jpg.asset.json";
import gala from "@/assets/devereaux-gala.jpg.asset.json";
import expo from "@/assets/devereaux-expo.jpg.asset.json";

export const Route = createFileRoute("/experience")({
  head: () => ({
    meta: [
      { title: "The Experience — Private Magician & Mentalist Las Vegas | Devereaux" },
      { name: "description", content: "Strolling close-up magic, salon mentalism and private séances — sophisticated entertainment for private estates, galas, and corporate events worldwide." },
      { property: "og:title", content: "The Experience — Devereaux" },
      { property: "og:description", content: "Three sophisticated formats for the world's most discerning hosts." },
      { property: "og:image", content: gala.url },
      { property: "og:url", content: "/experience" },
    ],
    links: [{ rel: "canonical", href: "/experience" }],
  }),
  component: Experience,
});

const offerings = [
  {
    name: "Strolling Close-Up",
    img: gala.url,
    duration: "1–3 hours · Up to 200 guests",
    price: "From $4,500",
    desc: "Devereaux moves through your reception with the easy presence of a guest who happens to be a sorcerer. Small miracles for small groups, repeated all evening — borrowed rings, signed cards, watches that vanish from one wrist and reappear on another.",
    includes: ["Pre-event styling consult", "Up to 3 hours strolling", "Custom-printed playing cards as keepsakes", "Travel coordination worldwide"],
  },
  {
    name: "Salon Mentalism",
    img: expo.url,
    duration: "35–55 minutes · 12 to 60 seated guests",
    price: "From $8,500",
    desc: "A seated, theatrical experience. Devereaux works without props, without confederates, and (he insists) without supernatural assistance. Your guests will disagree with him on the last point.",
    includes: ["Theatrical lighting design notes", "Sound design & cued music", "Custom opening tailored to host", "Recorded sizzle reel for host (private)"],
  },
  {
    name: "The Private Séance",
    img: headshot.url,
    duration: "By invitation · 6 to 14 guests",
    price: "On application",
    desc: "An after-hours ceremony, scripted for the host and the host alone. Conducted by candlelight in a room of your choosing. NDA-bound. Photographs forbidden. Conversations encouraged.",
    includes: ["Bespoke ritual design", "On-site styling team", "Mutual NDA included", "Single performance worldwide per month"],
  },
];

function Experience() {
  return (
    <>
      <section className="pt-40 pb-20">
        <div className="container-luxe max-w-4xl">
          <span className="eyebrow">The Experience</span>
          <h1 className="mt-5 font-display text-6xl md:text-7xl leading-[0.95]">
            Three ways to <span className="italic text-gold-gradient">undo</span> a room.
          </h1>
          <p className="mt-8 text-lg text-foreground/75 max-w-2xl leading-relaxed">
            Every Devereaux engagement is bespoke. What follows are the three formats most often requested by private hosts, corporate concierges, and the occasional foreign embassy.
          </p>
        </div>
      </section>

      <section className="pb-32">
        <div className="container-luxe space-y-24">
          {offerings.map((o, i) => (
            <article key={o.name} className={`grid md:grid-cols-12 gap-10 items-center ${i % 2 ? "md:[&>*:first-child]:order-2" : ""}`}>
              <div className="md:col-span-6">
                <img src={o.img} alt={o.name} className="w-full aspect-[4/3] object-cover" loading="lazy" />
              </div>
              <div className="md:col-span-6">
                <span className="eyebrow">Offering {String(i + 1).padStart(2, "0")}</span>
                <h2 className="mt-3 font-display text-5xl">{o.name}</h2>
                <div className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-sm text-muted-foreground">
                  <span>{o.duration}</span><span className="text-gold">{o.price}</span>
                </div>
                <p className="mt-6 text-foreground/80 leading-relaxed">{o.desc}</p>
                <ul className="mt-6 space-y-2">
                  {o.includes.map((inc) => (
                    <li key={inc} className="flex items-start gap-3 text-sm text-foreground/75">
                      <Check className="size-4 text-gold mt-0.5 shrink-0" />{inc}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="py-20 border-t border-border bg-ink/40">
        <div className="container-luxe text-center max-w-2xl">
          <h2 className="font-display text-4xl">Have a date in mind?</h2>
          <p className="mt-4 text-foreground/75">Devereaux accepts a limited number of engagements each month. Reach out early — sooner if your date falls on a Saturday in Vegas, or anywhere on the French Riviera in July.</p>
          <Link to="/inquire" className="mt-8 inline-flex items-center gap-3 bg-gold-foil px-7 py-4 text-[0.72rem] tracking-[0.3em] uppercase font-medium">
            Request Availability <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
