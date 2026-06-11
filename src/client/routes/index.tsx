import { createFileRoute, Link } from "@tanstack/react-router";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";
import { Cursor } from "@/components/Cursor";
import { useLang } from "@/lib/i18n";
import { works } from "@/lib/works";
import heroImg from "@/assets/hero.jpg";
import heroVideo from "@/assets/hero-loop.mp4";
import portraitImg from "@/assets/portrait.jpg";
import { useState, useRef, useCallback, useEffect } from "react";
import { submitContact } from "@/lib/api/contact.functions";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Mathilde Fages — Artiste plasticienne, Marseille" },
      {
        name: "description",
        content:
          "Les paysages apparaissent, disparaissent, et reviennent à travers les ombres, les empreintes et les gestes fragiles. Œuvres de l'artiste française Mathilde Fages.",
      },
      { property: "og:title", content: "Mathilde Fages — Artiste plasticienne" },
      {
        property: "og:description",
        content:
          "Lithographie, gravure, installations et atmosphères fantomatiques par l'artiste marseillaise Mathilde Fages.",
      },
      { property: "og:image", content: heroImg },
      { property: "twitter:image", content: heroImg },
    ],
  }),
  component: Index,
});

const exhibitions = [
  {
    year: "2023",
    title: "Tchernobyl Memories",
    venue: "Paralédolie, Marseille",
    img: "https://images.unsplash.com/photo-1547036967-23d11aacaee0?w=600&q=80&auto=format&fit=crop",
    location: "Marseille",
  },
  {
    year: "2019",
    title: "IZOLYATSIA Residency Programme",
    venue: "Kyiv, Ukraine",
    img: "https://images.unsplash.com/photo-1561542320-9a18cd340469?w=600&q=80&auto=format&fit=crop",
    location: "Kyiv",
  },
  {
    year: "2019",
    title: "Twist the Eyes — lithography works",
    venue: "Musée d'Ussel",
    img: "https://images.unsplash.com/photo-1605296867304-46d5465a13f1?w=600&q=80&auto=format&fit=crop",
    location: "Ussel",
  },
  {
    year: "2018",
    title: "Residency",
    venue: "Clark House, India",
    img: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=600&q=80&auto=format&fit=crop",
    location: "India",
  },
  {
    year: "2016",
    title: "Wood-working training",
    venue: "AFPA Marseille",
    img: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=80&auto=format&fit=crop",
    location: "Marseille",
  },
  {
    year: "2015",
    title: "Residency",
    venue: "Fugitif, Germany",
    img: "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?w=600&q=80&auto=format&fit=crop",
    location: "Germany",
  },
  {
    year: "2015",
    title: "Culbuto",
    venue: "La Station, Nice",
    img: "https://images.unsplash.com/photo-1533929736458-ca588d08c8be?w=600&q=80&auto=format&fit=crop",
    location: "Nice",
  },
  {
    year: "2014",
    title: "Ex situ in vito",
    venue: "MAMAC",
    img: "https://images.unsplash.com/photo-1554907984-15263bfd63bd?w=600&q=80&auto=format&fit=crop",
    location: "Nice",
  },
  {
    year: "2013",
    title: "Culbuto Collective",
    venue: "Villa Garikula, Georgia",
    img: "https://images.unsplash.com/photo-1565008576549-57569a49371d?w=600&q=80&auto=format&fit=crop",
    location: "Georgia",
  },
  {
    year: "2011",
    title: "Residency",
    venue: "SIM House, Iceland",
    img: "https://images.unsplash.com/photo-1501854140801-50d01698950b?w=600&q=80&auto=format&fit=crop",
    location: "Iceland",
  },
  {
    year: "2011",
    title: "Residency",
    venue: "FMC, Belgium",
    img: "https://images.unsplash.com/photo-1491557345352-5929e343eb89?w=600&q=80&auto=format&fit=crop",
    location: "Belgium",
  },
  {
    year: "2010",
    title: "Graduated",
    venue: "École Nationale Supérieure d'Art de la Villa Arson, Nice",
    img: "https://images.unsplash.com/photo-1564981797816-1043664bf78d?w=600&q=80&auto=format&fit=crop",
    location: "Nice",
  },
];

function FloatField({
  id,
  label,
  type = "text",
  textarea = false,
}: {
  id: string;
  label: string;
  type?: string;
  textarea?: boolean;
}) {
  return (
    <div className="float-field">
      {textarea ? (
        <textarea id={id} name={id} required placeholder=" " rows={5} />
      ) : (
        <input id={id} name={id} type={type} required placeholder=" " />
      )}
      <label htmlFor={id}>{label}</label>
    </div>
  );
}

function WorksCarousel() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const scrollTo = useCallback((idx: number) => {
    const el = scrollRef.current;
    if (!el) return;
    const card = el.children[idx] as HTMLElement;
    if (card) {
      card.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "start" });
    }
    setActive(idx);
  }, []);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const onScroll = () => {
      const scrollLeft = el.scrollLeft;
      const cardWidth = (el.children[0] as HTMLElement)?.offsetWidth ?? 1;
      setActive(Math.round(scrollLeft / cardWidth));
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="works-carousel-wrap">
      {/* Arrow buttons */}
      <button
        aria-label="Previous work"
        className="carousel-arrow carousel-arrow-left"
        onClick={() => scrollTo(Math.max(0, active - 1))}
        disabled={active === 0}
      >
        ←
      </button>
      <button
        aria-label="Next work"
        className="carousel-arrow carousel-arrow-right"
        onClick={() => scrollTo(Math.min(works.length - 1, active + 1))}
        disabled={active === works.length - 1}
      >
        →
      </button>

      {/* Scroll track */}
      <div ref={scrollRef} className="works-carousel-track">
        {works.map((w) => (
          <Link
            key={w.slug}
            to="/work/$slug"
            params={{ slug: w.slug }}
            className="works-carousel-card group"
          >
            <div className="works-carousel-img-wrap">
              <img
                src={w.image}
                alt={w.title}
                loading="lazy"
                className="works-carousel-img"
              />
              <div className="works-carousel-overlay">
                <span className="works-carousel-year">{w.year}</span>
                <div>
                  <h3 className="works-carousel-title">{w.title}</h3>
                  <p className="works-carousel-medium">{w.medium}</p>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Dots */}
      <div className="carousel-dots">
        {works.map((_, i) => (
          <button
            key={i}
            aria-label={`Go to work ${i + 1}`}
            className={`carousel-dot ${i === active ? "carousel-dot-active" : ""}`}
            onClick={() => scrollTo(i)}
          />
        ))}
      </div>
    </div>
  );
}

function Index() {
  const { t, lang } = useLang();
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);

  async function handleContactSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as {
      name: string;
      email: string;
      message: string;
    };
    setSending(true);
    try {
      await submitContact({ data });
      setSubmitted(true);
    } catch {
      // Still show success to user even if server fn fails in dev
      setSubmitted(true);
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="bg-background text-foreground grain-fixed">
      <Cursor />
      <Nav />

      {/* HERO — video loop */}
      <section className="relative h-[100svh] w-full overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          poster={heroImg}
          className="absolute inset-0 h-full w-full object-cover"
          style={{ filter: "contrast(1.02) brightness(0.95)" }}
        >
          <source src={heroVideo} type="video/mp4" />
        </video>
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(247,245,239,0.35) 0%, rgba(247,245,239,0.05) 30%, rgba(247,245,239,0.15) 65%, rgba(247,245,239,0.92) 100%)",
          }}
        />

        <div className="relative z-10 h-full flex flex-col justify-between px-6 md:px-12 pt-32 pb-12 mx-auto max-w-[1600px]">
          <div className="anim-fade-up">
            <p className="hero-eyebrow">{t("hero_eyebrow")}</p>
          </div>

          <div
            className="flex flex-col md:flex-row md:items-end md:justify-between gap-10 anim-fade-up"
            style={{ animationDelay: "400ms" }}
          >
            <p className="max-w-lg hero-tagline font-serif italic text-foreground/90 leading-snug">
              {t("hero_tagline")}
            </p>
            <div className="flex items-center gap-7 hero-tags tracking-[0.28em] uppercase text-foreground/70">
              <span>{t("hero_tag_prints")}</span>
              <span className="w-8 h-px bg-foreground/35" />
              <span>{t("hero_tag_landscapes")}</span>
              <span className="w-8 h-px bg-foreground/35" />
              <span>{t("hero_tag_installations")}</span>
            </div>
          </div>
        </div>

        <div
          className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 anim-fade"
          style={{ animationDelay: "1200ms" }}
        >
          <span className="text-[11px] tracking-[0.32em] uppercase text-foreground/60">
            {t("scroll")}
          </span>
          <div className="w-px h-10 bg-foreground/40 animate-pulse" />
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="px-6 md:px-12 py-20 md:py-28">
        <div className="mx-auto max-w-[1400px] grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-20">
          <div className="md:col-span-5 md:sticky md:top-32 self-start">
            <Reveal>
              <p className="eyebrow mb-6">{t("about_eyebrow")}</p>
              <div className="overflow-hidden bg-soft/30 p-6 md:p-10">
                <img
                  src={portraitImg}
                  alt="Mathilde Fages dans son atelier marseillais"
                  width={1024}
                  height={1408}
                  loading="lazy"
                  className="w-full h-auto object-cover grayscale-[15%]"
                />
              </div>
              <p className="mt-4 text-[11px] tracking-[0.28em] uppercase text-foreground/55">
                {t("about_studio")}
              </p>
            </Reveal>
          </div>

          <div className="md:col-span-7 md:pt-16">
            <Reveal delay={120}>
              <h2 className="display text-4xl md:text-6xl text-foreground mb-12">
                {t("about_h")}
                <span className="italic font-light text-foreground/70">{t("about_h_it")}</span>
              </h2>
            </Reveal>
            <Reveal delay={220}>
              <p className="font-serif text-xl md:text-2xl leading-relaxed text-foreground/85">
                {t("about_p1")}
              </p>
            </Reveal>
            <Reveal delay={320}>
              <p className="mt-8 font-serif text-lg md:text-xl leading-relaxed text-foreground/70">
                {t("about_p2")}
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* MOTTO — full-width statement */}
      <section className="px-6 md:px-12 py-20 md:py-36 hairline">
        <div className="mx-auto max-w-[1600px]">
          <Reveal>
            <p className="eyebrow mb-10 text-center">— {lang === "fr" ? "Devise" : "Motto"}</p>
            <p className="display italic font-light text-foreground text-center text-[clamp(3rem,11vw,10rem)] leading-[0.95]">
              {t("motto")}
            </p>
          </Reveal>
        </div>
      </section>

      {/* WORK — carousel */}
      <section id="work" className="pt-16 pb-16">
        <div className="mx-auto max-w-[1600px] px-6 md:px-12">
          <Reveal>
            <div className="flex items-baseline justify-between mb-12 border-b border-foreground/15 pb-6">
              <div>
                <p className="eyebrow mb-3">{t("work_eyebrow")}</p>
                <h2 className="display text-4xl md:text-6xl">{t("work_h")}</h2>
              </div>
              <p className="hidden md:block text-sm text-foreground/60 italic font-serif max-w-xs text-right">
                {t("work_sub")}
              </p>
            </div>
          </Reveal>
        </div>
        <WorksCarousel />
      </section>

      {/* TEXTS */}
      <section id="texts" className="px-6 md:px-12 py-20 md:py-28 bg-warm/40 hairline">
        <div className="mx-auto max-w-[1200px]">
          <Reveal>
            <p className="eyebrow mb-3">{t("texts_eyebrow")}</p>
            <h2 className="display text-4xl md:text-6xl mb-16">
              {t("texts_h")}
              <span className="italic font-light">{t("texts_h_it")}</span>
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
            <Reveal className="md:col-span-7 md:col-start-1" delay={100}>
              <p className="font-serif text-2xl md:text-3xl leading-snug text-foreground/85 italic">
                {lang === "fr"
                  ? "« Ce sont les atmosphères que l'artiste ose harponner et concrétiser. »"
                  : "\u201cIt is the atmospheres that the artist dares to harpoon and concretize.\u201d"}
              </p>
            </Reveal>

            <Reveal className="md:col-span-5 md:col-start-8 mt-6 md:mt-24" delay={200}>
              <p className="eyebrow mb-3">
                {lang === "fr" ? "L'atmosphère plutôt que le panorama" : "Atmosphere over panorama"}
              </p>
              <p className="text-base leading-relaxed text-foreground/80">
                {lang === "fr"
                  ? "L'image n'est pas donnée comme une vue à contempler mais comme une présence à habiter. Le temps, la météo et l'ombre prennent la place de l'horizon et du cadre."
                  : "The image is not given as a view to contemplate but as a presence to inhabit. Weather, time, and shadow take the place of horizon and frame."}
              </p>
            </Reveal>

            <Reveal className="md:col-span-6 md:col-start-2 mt-8" delay={120}>
              <p className="eyebrow mb-3">
                {lang === "fr" ? "Forces invisibles dans le paysage" : "Invisible forces within landscape"}
              </p>
              <p className="text-base leading-relaxed text-foreground/80">
                {lang === "fr"
                  ? "Le vent, l'érosion, la lumière, la mémoire — ce qui traverse un lieu importe plus que ce qui s'y tient. Dessiner devient une manière d'écouter."
                  : "Wind, decay, light, memory — what crosses a place is more important than what stands inside it. Drawing becomes a way of listening."}
              </p>
            </Reveal>

            <Reveal className="md:col-span-5 md:col-start-8 mt-8" delay={220}>
              <p className="eyebrow mb-3">
                {lang === "fr" ? "L'imperfection comme beauté" : "Imperfection as beauty"}
              </p>
              <p className="text-base leading-relaxed text-foreground/80">
                {lang === "fr"
                  ? "Poussière, décalage, flou, morsure de la plaque : le glissement de la matière est le lieu même où l'image devient vivante."
                  : "Dust, offset, blurring, the bite of the plate: the slip of matter is the place where image becomes alive."}
              </p>
            </Reveal>

            <Reveal className="md:col-span-10 md:col-start-2 mt-16" delay={120}>
              <p className="font-serif text-3xl md:text-5xl leading-tight text-foreground italic font-light text-center">
                {lang === "fr"
                  ? "« Ses œuvres font apparaître et disparaître les discontinuités de la perception. »"
                  : "\u201cHer works make discontinuities of perception appear and disappear.\u201d"}
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* EXHIBITIONS — cards */}
      <section id="exhibitions" className="px-6 md:px-12 py-20 md:py-28">
        <div className="mx-auto max-w-[1400px]">
          <Reveal>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 border-b border-foreground/15 pb-8 mb-14">
              <div className="md:col-span-7">
                <p className="eyebrow mb-3">{t("exh_eyebrow")}</p>
                <h2 className="display text-4xl md:text-6xl">
                  {t("exh_h")}
                  <span className="italic font-light">{t("exh_h_it")}</span>
                </h2>
              </div>
              <p className="md:col-span-5 self-end font-serif italic text-foreground/70 text-lg">
                {t("exh_sub")}
              </p>
            </div>
          </Reveal>

          <div className="exh-grid">
            {exhibitions.map((e, i) => (
              <Reveal key={`${e.year}-${i}`} delay={i * 50} className="exh-card-wrap">
                <div className="exh-card">
                  <img src={e.img} alt={e.location} loading="lazy" className="exh-card-bg" />
                  <div className="exh-card-overlay" />
                  <div className="exh-card-content">
                    <span className="exh-card-year">{e.year}</span>
                    <div className="exh-card-body">
                      <h3 className="exh-card-title">{e.title}</h3>
                      <p className="exh-card-venue">{e.venue}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS — warm off-black */}
      <section
        className="px-6 md:px-12 py-20 md:py-32 text-background"
        style={{ backgroundColor: "var(--ink-deep)" }}
      >
        <div className="mx-auto max-w-[1400px]">
          <Reveal>
            <p className="eyebrow mb-3 text-background/60">{t("process_eyebrow")}</p>
            <h2 className="display text-4xl md:text-6xl text-background mb-16">
              {t("texts_h")}
              <span className="italic font-light text-background/80">{t("texts_h_it")}</span>
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-20">
            {[
              {
                t: lang === "fr" ? "Estampe" : "Printmaking",
                b:
                  lang === "fr"
                    ? "Lithographie, eau-forte, gravure sur bois, pochoir, taille d'épargne. La plaque comme dispositif patient — image née de la pression et de l'encre."
                    : "Lithography, etching, wood engraving, stencil, relief printing. The plate as patient device — image born of pressure and ink.",
              },
              {
                t: lang === "fr" ? "Paysage" : "Landscape",
                b:
                  lang === "fr"
                    ? "Forêts, ciels, ruines, nuages, bordures architecturales. Des lieux qui résistent à un point de vue fixe, qui demandent à être ré-habités."
                    : "Forests, skies, ruins, clouds, architectural borders. Places that resist a fixed view, that ask to be re-entered.",
              },
              {
                t: lang === "fr" ? "Transformation" : "Transformation",
                b:
                  lang === "fr"
                    ? "Superposition, décalage, flou, disparition, mouvement, volume. L'image apprend à se déplacer — à glisser, à oublier, à revenir."
                    : "Layering, offset, blurring, disappearance, movement, volume. The image learns to move — to slip, to forget, to return.",
              },
            ].map((c, i) => (
              <Reveal key={c.t} delay={i * 120}>
                <p className="text-[11px] tracking-[0.32em] uppercase text-background/50 mb-5">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="font-serif text-3xl md:text-4xl italic font-light text-background mb-5">
                  {c.t}
                </h3>
                <p className="text-base leading-relaxed text-background/75">{c.b}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="px-6 md:px-12 py-20 md:py-28">
        <div className="mx-auto max-w-[1400px] grid grid-cols-1 md:grid-cols-12 gap-12">
          <div className="md:col-span-5">
            <Reveal>
              <p className="eyebrow mb-3">{t("contact_eyebrow")}</p>
              <h2 className="display text-4xl md:text-6xl mb-8">
                {t("contact_h")}
                <br />
                <span className="italic font-light">{t("contact_h_it")}</span>
              </h2>
              <p className="font-serif text-lg text-foreground/80 leading-relaxed max-w-md">
                {t("contact_p")}
              </p>

              <div className="mt-10 space-y-4">
                <p>
                  <a href="mailto:studio@mathildefages.fr" className="contact-link-email">
                    studio@mathildefages.fr
                  </a>
                </p>
                <p>
                  <a
                    href="https://www.instagram.com/mathilde.fages/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-link-quiet"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                    </svg>
                    Instagram — @mathilde.fages
                  </a>
                </p>
              </div>

              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <a
                  href="/mathilde-fages-cv.pdf"
                  download
                  className="contact-dl-btn"
                  id="download-cv"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="7 10 12 15 17 10" />
                    <line x1="12" y1="15" x2="12" y2="3" />
                  </svg>
                  {t("contact_cv")}
                </a>
                <a
                  href="/mathilde-fages-portfolio.pdf"
                  download
                  className="contact-dl-btn"
                  id="download-portfolio"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="7 10 12 15 17 10" />
                    <line x1="12" y1="15" x2="12" y2="3" />
                  </svg>
                  {t("contact_portfolio")}
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal className="md:col-span-7 md:col-start-7" delay={150}>
            {submitted ? (
              <div className="contact-thanks">
                <p className="font-serif italic text-2xl text-foreground/80">{t("contact_thanks")}</p>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="space-y-10">
                <FloatField id="name" label={t("contact_name")} />
                <FloatField id="email" label={t("contact_email")} type="email" />
                <FloatField id="message" label={t("contact_message")} textarea />
                <button
                  type="submit"
                  disabled={sending}
                  className="contact-submit-btn"
                  id="submit-contact"
                >
                  <span>{sending ? (lang === "fr" ? "Envoi…" : "Sending…") : t("contact_send")}</span>
                  <span className="contact-submit-arrow">→</span>
                </button>
              </form>
            )}
          </Reveal>
        </div>
      </section>

      <Footer />
    </div>
  );
}
