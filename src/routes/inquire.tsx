import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, MapPin, Calendar, Check, Phone } from "lucide-react";
import { toast } from "sonner";
import headshot from "@/assets/devereaux-headshot.jpg.asset.json";

export const Route = createFileRoute("/inquire")({
  head: () => ({
    meta: [
      { title: "Reserve a Date — Book Devereaux for Your Private Event" },
      { name: "description", content: "Request availability for Devereaux's mentalism and close-up magic at your private estate, gala, wedding or corporate event in Las Vegas or worldwide." },
      { property: "og:title", content: "Reserve a Date with Devereaux" },
      { property: "og:description", content: "Inquire about private bookings — Las Vegas and worldwide." },
      { property: "og:image", content: headshot.url },
      { property: "og:url", content: "/inquire" },
    ],
    links: [{ rel: "canonical", href: "/inquire" }],
  }),
  component: Inquire,
});

function Inquire() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    // Store inquiries locally; production would route to an email service.
    try {
      const list = JSON.parse(localStorage.getItem("devereaux:inquiries") ?? "[]");
      list.push({ ...Object.fromEntries(data), at: new Date().toISOString() });
      localStorage.setItem("devereaux:inquiries", JSON.stringify(list));
    } catch {}
    setSent(true);
    toast.success("Your inquiry has been received. Devereaux will reply within 48 hours.");
  };

  return (
    <section className="pt-40 pb-32">
      <div className="container-luxe grid md:grid-cols-12 gap-16">
        <div className="md:col-span-5">
          <span className="eyebrow">Reservations</span>
          <h1 className="mt-4 font-display text-5xl md:text-6xl leading-[0.98]">
            Reserve a <span className="italic text-gold-gradient">date</span>.
          </h1>
          <p className="mt-6 text-foreground/75 leading-relaxed">
            Devereaux performs a limited number of engagements each month. Tell us a little about your event and he will respond personally within 48 hours.
          </p>

          <ul className="mt-10 space-y-5 text-sm">
            <li className="flex gap-4"><Phone className="size-5 text-gold mt-0.5" /><div><div className="eyebrow">24/7 Concierge</div><a href="tel:+17029196964" className="text-foreground/85 hover:text-gold">(702) 919-6964</a></div></li>
            <li className="flex gap-4"><Mail className="size-5 text-gold mt-0.5" /><div><div className="eyebrow">Email</div><a href="mailto:booking@devereauxenigma.com" className="text-foreground/85 hover:text-gold">booking@devereauxenigma.com</a></div></li>
            <li className="flex gap-4"><Mail className="size-5 text-gold mt-0.5" /><div><div className="eyebrow">General Inquiries</div><a href="mailto:gb@devereauxrising.com" className="text-foreground/85 hover:text-gold">gb@devereauxrising.com</a></div></li>
            <li className="flex gap-4"><MapPin className="size-5 text-gold mt-0.5" /><div><div className="eyebrow">Home Base</div><span className="text-foreground/85">Las Vegas · Nevada</span></div></li>
            <li className="flex gap-4"><Calendar className="size-5 text-gold mt-0.5" /><div><div className="eyebrow">Coverage</div><span className="text-foreground/85">North America · Europe · Asia · The Gulf</span></div></li>
          </ul>
        </div>

        <div className="md:col-span-7">
          {sent ? (
            <div className="border-hairline p-14 text-center bg-ink/40">
              <Check className="size-12 text-gold mx-auto" />
              <h2 className="mt-5 font-display text-3xl">Beautifully done.</h2>
              <p className="mt-4 text-foreground/75 max-w-md mx-auto">Your inquiry is on its way to Devereaux. He reads every message himself and will reply, by hand, within forty-eight hours.</p>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="border-hairline p-8 md:p-10 bg-ink/40 space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <Field label="Your name" name="name" required />
                <Field label="Email" name="email" type="email" required />
              </div>
              <div className="grid sm:grid-cols-2 gap-5">
                <Field label="Event date" name="date" type="date" />
                <Field label="Location / city" name="location" placeholder="Las Vegas, Monaco, Singapore…" />
              </div>
              <div className="grid sm:grid-cols-2 gap-5">
                <Select label="Format" name="format" options={["Strolling Close-Up", "Salon Mentalism", "Private Séance", "Not sure yet"]} />
                <Field label="Approx. guests" name="guests" placeholder="20, 80, 200…" />
              </div>
              <div>
                <label className="eyebrow block mb-2">Tell Devereaux about the evening</label>
                <textarea name="notes" rows={5} className="w-full bg-ink/60 border border-border focus:border-gold outline-none px-4 py-3 text-sm placeholder:text-muted-foreground/60" placeholder="The occasion, the host, the room, the mood…" />
              </div>
              <button type="submit" className="bg-gold-foil w-full py-4 text-[0.72rem] tracking-[0.3em] uppercase font-medium hover:brightness-110 transition">
                Request Availability
              </button>
              <p className="text-xs text-muted-foreground text-center">All inquiries treated with absolute discretion.</p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function Field({ label, ...props }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="block">
      <span className="eyebrow block mb-2">{label}</span>
      <input {...props} className="w-full bg-ink/60 border border-border focus:border-gold outline-none px-4 py-3 text-sm placeholder:text-muted-foreground/60 transition-colors" />
    </label>
  );
}

function Select({ label, name, options }: { label: string; name: string; options: string[] }) {
  return (
    <label className="block">
      <span className="eyebrow block mb-2">{label}</span>
      <select name={name} className="w-full bg-ink/60 border border-border focus:border-gold outline-none px-4 py-3 text-sm">
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
    </label>
  );
}
