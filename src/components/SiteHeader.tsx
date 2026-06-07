import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X, Phone } from "lucide-react";

const nav = [
  { to: "/", label: "Home" },
  { to: "/experience", label: "Experience" },
  { to: "/gallery", label: "Gallery" },
  { to: "/blog", label: "Journal" },
  { to: "/curiosity", label: "Curiosity Corner" },
  { to: "/inquire", label: "Inquire" },
] as const;

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [pathname]);

  return (
    <>
      <div className="fixed top-0 inset-x-0 z-[60] bg-ink/90 border-b border-border/50 hidden lg:block">
        <div className="container-luxe flex justify-end items-center h-8 gap-6">
          <a href="tel:+17029196964" className="flex items-center gap-2 text-[0.65rem] tracking-[0.2em] uppercase text-muted-foreground hover:text-gold transition">
            <Phone className="size-3" />
            24/7 Concierge · (702) 919-6964
          </a>
          <a href="mailto:booking@devereauxenigma.com" className="text-[0.65rem] tracking-[0.2em] uppercase text-muted-foreground hover:text-gold transition">
            booking@devereauxenigma.com
          </a>
          <a href="mailto:gb@devereauxrising.com" className="text-[0.65rem] tracking-[0.2em] uppercase text-muted-foreground hover:text-gold transition">
            gb@devereauxrising.com
          </a>
        </div>
      </div>
      <header className={`fixed top-0 lg:top-8 inset-x-0 z-50 transition-all duration-500 ${scrolled ? "bg-ink/85 backdrop-blur-xl border-b border-border" : "bg-transparent"}`}>
        <div className="container-luxe flex items-center justify-between h-20">
          <Link to="/" className="flex items-center gap-3 group">
            <svg viewBox="0 0 60 60" className="h-9 w-9 text-gold" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden>
              <path d="M30 6 L52 52 L8 52 Z" />
              <path d="M30 14 L46 48 L14 48 Z" opacity="0.5" />
              <text x="30" y="42" textAnchor="middle" fontFamily="Cormorant Garamond" fontSize="18" fill="currentColor" stroke="none">Ɛ</text>
            </svg>
            <div className="leading-none">
              <div className="font-display text-lg tracking-wide text-gold-gradient">DEVEREAUX</div>
              <div className="text-[0.55rem] tracking-[0.4em] text-muted-foreground uppercase mt-0.5">The Enigma</div>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-9">
            {nav.slice(0, -1).map((item) => {
              const active = pathname === item.to || (item.to !== "/" && pathname.startsWith(item.to));
              return (
                <Link key={item.to} to={item.to} className={`text-[0.72rem] tracking-[0.28em] uppercase transition-colors ${active ? "text-gold" : "text-foreground/75 hover:text-gold"}`}>
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden lg:block">
            <Link to="/inquire" className="bg-gold-foil px-5 py-2.5 text-[0.7rem] tracking-[0.28em] uppercase font-medium hover:brightness-110 transition">Reserve a Date</Link>
          </div>

          <button onClick={() => setOpen(!open)} className="lg:hidden text-gold p-2" aria-label="Menu">
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {open && (
          <div className="lg:hidden bg-ink/95 backdrop-blur-xl border-t border-border">
            <nav className="container-luxe py-6 flex flex-col gap-5">
              {nav.map((item) => (
                <Link key={item.to} to={item.to} className="text-sm tracking-[0.25em] uppercase text-foreground/80 hover:text-gold">
                  {item.label}
                </Link>
              ))}
              <a href="tel:+17029196964" className="text-sm tracking-[0.25em] uppercase text-foreground/80 hover:text-gold flex items-center gap-2">
                <Phone className="size-4" /> (702) 919-6964
              </a>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
