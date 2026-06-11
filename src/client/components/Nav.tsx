import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useLang } from "@/lib/i18n";

export function Nav() {
  const { lang, setLang, t } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const items = [
    { label: t("nav_work"), href: "/#work" },
    { label: t("nav_about"), href: "/#about" },
    { label: t("nav_exhibitions"), href: "/#exhibitions" },
    { label: t("nav_texts"), href: "/#texts" },
    { label: t("nav_contact"), href: "/#contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-700 ${
        scrolled
          ? "bg-background/85 backdrop-blur-md py-4 border-b border-foreground/10"
          : "bg-transparent py-6"
      }`}
    >
      <div className="mx-auto max-w-[1600px] px-6 md:px-12 flex items-center justify-between gap-6">
        <Link to="/" className="font-serif text-lg md:text-xl tracking-tight text-foreground">
          <span className="font-light">Mathilde</span> <span className="italic">Fages</span>
        </Link>

        <nav className="hidden md:flex items-center gap-10">
          {items.map((it) => (
            <a
              key={it.label}
              href={it.href}
              className="link-quiet text-[11px] tracking-[0.28em] uppercase text-foreground/75 hover:text-foreground transition-colors"
            >
              {it.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3 text-[11px] tracking-[0.28em] uppercase">
          <button
            onClick={() => setLang("fr")}
            className={lang === "fr" ? "text-foreground" : "text-foreground/40 hover:text-foreground/80 transition-colors"}
            aria-label="Français"
          >
            FR
          </button>
          <span className="text-foreground/30">|</span>
          <button
            onClick={() => setLang("en")}
            className={lang === "en" ? "text-foreground" : "text-foreground/40 hover:text-foreground/80 transition-colors"}
            aria-label="English"
          >
            EN
          </button>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-[11px] tracking-[0.28em] uppercase"
          aria-label="Menu"
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-background border-t border-foreground/10 mt-4">
          <nav className="flex flex-col px-6 py-6 gap-5">
            {items.map((it) => (
              <a
                key={it.label}
                href={it.href}
                onClick={() => setOpen(false)}
                className="text-sm tracking-[0.28em] uppercase text-foreground/75"
              >
                {it.label}
              </a>
            ))}
            <div className="flex items-center gap-3 text-[11px] tracking-[0.28em] uppercase pt-4 border-t border-foreground/10">
              <button onClick={() => setLang("fr")} className={lang === "fr" ? "text-foreground" : "text-foreground/40"}>FR</button>
              <span className="text-foreground/30">|</span>
              <button onClick={() => setLang("en")} className={lang === "en" ? "text-foreground" : "text-foreground/40"}>EN</button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
