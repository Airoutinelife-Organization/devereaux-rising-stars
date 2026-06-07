import { createFileRoute } from "@tanstack/react-router";
import enigma from "@/assets/devereaux-enigma.jpg.asset.json";
import bar from "@/assets/devereaux-bar.jpg.asset.json";
import gala from "@/assets/devereaux-gala.jpg.asset.json";
import expo from "@/assets/devereaux-expo.jpg.asset.json";
import cards from "@/assets/devereaux-cards.jpg.asset.json";
import money from "@/assets/devereaux-money.jpg.asset.json";
import cigar from "@/assets/devereaux-cigar.jpg.asset.json";
import headshot from "@/assets/devereaux-headshot.jpg.asset.json";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery — The Tricks & Theatres of Devereaux" },
      { name: "description", content: "A curated gallery of Devereaux's signature illusions, close-up sleights, and the rooms — from Las Vegas ballrooms to private salons — where the impossible has happened." },
      { property: "og:title", content: "Gallery — Devereaux" },
      { property: "og:description", content: "Signature illusions, sleights, and the rooms where they happened." },
      { property: "og:image", content: gala.url },
      { property: "og:url", content: "/gallery" },
    ],
    links: [{ rel: "canonical", href: "/gallery" }],
  }),
  component: Gallery,
});

const tricks = [
  { img: cards.url, title: "The Anointed Card", trick: "A signed selection vanishes, then reappears nested in three sealed envelopes — the last held by the guest all along.", tag: "Close-Up" },
  { img: money.url, title: "The Borrowed Bank", trick: "Three borrowed hundreds dissolve into the spectator's own pocket. The serial numbers match. The pocket is not Devereaux's.", tag: "Sleight of Hand" },
  { img: cigar.url, title: "The Habano Switch", trick: "A guest's freshly clipped cigar transforms — wrapper, band, and all — into a vintage Padrón. He keeps it.", tag: "Object Transformation" },
  { img: gala.url, title: "The Diamond Divination", trick: "A woman thinks of an heirloom in her safe at home. Devereaux describes its setting, carats, and the inscription on the inner band.", tag: "Mentalism" },
  { img: enigma.url, title: "The Stranger's Memory", trick: "A guest recalls a name from childhood, never spoken aloud. Devereaux has written it on a card, sealed in the host's wine cellar, six hours earlier.", tag: "Prediction" },
  { img: bar.url, title: "The Last Drink", trick: "A spectator freely chooses any cocktail on the menu. The bartender opens a sealed envelope from the night before — same drink, same garnish.", tag: "Prediction" },
  { img: expo.url, title: "The Convention Wallet", trick: "Performed for thousands at trade shows: a borrowed badge, a borrowed bill, and a borrowed business card all change owners in plain sight.", tag: "Strolling" },
  { img: headshot.url, title: "The Quiet Reading", trick: "No cards. No props. Devereaux describes the guest's last argument, in their own words, in front of the person they had it with.", tag: "Mentalism" },
];

function Gallery() {
  return (
    <>
      <section className="pt-40 pb-16">
        <div className="container-luxe max-w-4xl">
          <span className="eyebrow">The Gallery</span>
          <h1 className="mt-5 font-display text-6xl md:text-7xl leading-[0.95]">
            A few <span className="italic text-gold-gradient">impossible</span> things.
          </h1>
          <p className="mt-7 text-lg text-foreground/75 max-w-2xl leading-relaxed">
            Devereaux's repertoire shifts with the room — but a few signature effects have followed him from Monaco to Manila. These are the ones guests still tell their friends about.
          </p>
        </div>
      </section>

      <section className="pb-32">
        <div className="container-luxe">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {tricks.map((t, i) => (
              <figure key={t.title} className={`group relative overflow-hidden border-hairline ${i % 5 === 0 ? "sm:col-span-2 sm:row-span-2" : ""}`}>
                <div className={`overflow-hidden ${i % 5 === 0 ? "aspect-[4/3]" : "aspect-[4/5]"}`}>
                  <img src={t.img} alt={t.title} className="w-full h-full object-cover transition-transform duration-[1200ms] group-hover:scale-110" loading="lazy" />
                </div>
                <figcaption className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent opacity-90 group-hover:opacity-100 transition flex flex-col justify-end p-6">
                  <span className="eyebrow text-gold">{t.tag}</span>
                  <h3 className="mt-2 font-display text-2xl">{t.title}</h3>
                  <p className="mt-2 text-sm text-foreground/85 leading-relaxed max-h-0 group-hover:max-h-40 overflow-hidden transition-all duration-500">{t.trick}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
