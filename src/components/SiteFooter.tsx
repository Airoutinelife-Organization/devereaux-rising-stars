import { Link } from "@tanstack/react-router";

export function SiteFooter() {
  return (
    <footer className="relative mt-32 border-t border-border bg-ink/60">
      <div className="container-luxe py-16 grid md:grid-cols-4 gap-10">
        <div className="md:col-span-2">
          <div className="font-display text-2xl text-gold-gradient">The Devereaux Enigma</div>
          <p className="mt-3 text-sm text-muted-foreground max-w-md leading-relaxed">
            A Las Vegas mentalist and close-up magician for private estates, galas, and the world's most discerning hospitality. Booking internationally.
          </p>
        </div>
        <div>
          <div className="eyebrow mb-4">Explore</div>
          <ul className="space-y-2 text-sm">
            <li><Link to="/experience" className="text-foreground/75 hover:text-gold">The Experience</Link></li>
            <li><Link to="/gallery" className="text-foreground/75 hover:text-gold">Gallery</Link></li>
            <li><Link to="/blog" className="text-foreground/75 hover:text-gold">The Journal</Link></li>
            <li><Link to="/curiosity" className="text-foreground/75 hover:text-gold">Curiosity Corner</Link></li>
          </ul>
        </div>
        <div>
          <div className="eyebrow mb-4">Reservations</div>
          <ul className="space-y-2 text-sm">
            <li><Link to="/inquire" className="text-foreground/75 hover:text-gold">Private Events</Link></li>
            <li><a href="mailto:booking@devereauxenigma.com" className="text-foreground/75 hover:text-gold">booking@devereauxenigma.com</a></li>
            <li><a href="mailto:gb@devereauxrising.com" className="text-foreground/75 hover:text-gold">gb@devereauxrising.com</a></li>
            <li><a href="tel:+17029196964" className="text-foreground/75 hover:text-gold">24/7 Concierge · (702) 919-6964</a></li>
            <li><span className="text-foreground/75">Las Vegas · Worldwide</span></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="container-luxe py-6 flex flex-col md:flex-row justify-between gap-3 text-[0.7rem] tracking-[0.25em] uppercase text-muted-foreground">
          <span>© {new Date().getFullYear()} The Devereaux Enigma</span>
          <span>Crafted in the shadows · Las Vegas, NV · <Link to="/admin" className="hover:text-gold">The Study</Link></span>
        </div>
      </div>
    </footer>
  );
}
