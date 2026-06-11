import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "fr" | "en";

type Dict = Record<string, { fr: string; en: string }>;

export const dict = {
  nav_work: { fr: "Œuvres", en: "Work" },
  nav_about: { fr: "À propos", en: "About" },
  nav_exhibitions: { fr: "Expositions", en: "Exhibitions" },
  nav_residencies: { fr: "Résidences", en: "Residencies" },
  nav_texts: { fr: "Textes", en: "Texts" },
  nav_contact: { fr: "Contact", en: "Contact" },

  hero_eyebrow: { fr: "Artiste plasticienne — Marseille", en: "Visual Artist — Marseille" },
  hero_tagline: {
    fr: "Les paysages apparaissent, disparaissent, et reviennent à travers les ombres, les empreintes et les gestes fragiles.",
    en: "Landscapes appear, disappear, and return through shadows, impressions, and fragile gestures.",
  },
  hero_tag_prints: { fr: "Estampes", en: "Prints" },
  hero_tag_landscapes: { fr: "Paysages", en: "Landscapes" },
  hero_tag_installations: { fr: "Installations", en: "Installations" },
  scroll: { fr: "Défiler", en: "Scroll" },

  about_eyebrow: { fr: "— À propos", en: "— About" },
  about_studio: { fr: "Atelier · Marseille", en: "Studio · Marseille" },
  about_h: { fr: "Une pratique des atmosphères,", en: "A practice of atmospheres," },
  about_h_it: { fr: " des ombres et des disparitions fragiles.", en: " shadows, and fragile disappearance." },
  about_p1: {
    fr: "Mathilde Fages est une artiste française qui vit et travaille à Marseille. Sa pratique circule entre techniques graphiques, lithographie, gravure, gravure sur bois, installation, dessin, intervention murale et volume. Son travail interroge le paysage et ses reflets, par superposition, décalage, flou, recouvrement et imperfection de la matière, pour révéler atmosphères, ombres, mouvements et traces fragiles de la disparition.",
    en: "Mathilde Fages is a French artist living and working in Marseille. Her practice moves between graphic techniques, lithography, engraving, wood engraving, installation, drawing, mural intervention, and volume. Her work investigates landscape and its reflections, using layering, shifting, blurring, offset, and material imperfection to reveal atmospheres, shadows, movement, and fragile traces of disappearance.",
  },
  about_p2: {
    fr: "Ses images sont souvent hypnagogiques : ni totalement visibles, ni complètement effacées. Forêts, ciels, ruines, nuages, espaces abandonnés et bordures architecturales deviennent lieux de transformation où la perception est instable et poétique.",
    en: "Her images are often hypnagogic: neither fully visible nor completely erased. Forests, skies, ruins, clouds, abandoned spaces, and architectural borders become spaces of transformation where perception is unstable and poetic.",
  },

  work_eyebrow: { fr: "— Œuvres choisies", en: "— Selected Works" },
  work_h: { fr: "Œuvres choisies", en: "Selected Works" },
  work_sub: {
    fr: "Onze œuvres entre 2011 et 2023 — estampes, dessins et installations.",
    en: "Eleven works between 2011 and 2023 — prints, drawings, and installations.",
  },

  texts_eyebrow: { fr: "— Textes critiques", en: "— Artistic Texts" },
  texts_h: { fr: "Matière, geste,", en: "Matter, gesture," },
  texts_h_it: { fr: " empreinte.", en: " impression." },

  exh_eyebrow: { fr: "— Résidences & Expositions", en: "— Residencies & Exhibitions" },
  exh_h: { fr: "Une trajectoire à travers", en: "A trajectory across" },
  exh_h_it: { fr: " des lieux.", en: " places." },
  exh_sub: {
    fr: "Œuvres présentées en France, Suisse, Allemagne, Islande, Géorgie, Inde et Ukraine.",
    en: "Works presented in France, Switzerland, Germany, Iceland, Georgia, India, and Ukraine.",
  },

  process_eyebrow: { fr: "— Processus", en: "— Process" },

  contact_eyebrow: { fr: "— Contact", en: "— Contact" },
  contact_h: { fr: "Atelier,", en: "Studio," },
  contact_h_it: { fr: "Marseille.", en: "Marseille." },
  contact_p: {
    fr: "Disponible pour expositions, résidences, commandes, collaborations et projets institutionnels.",
    en: "Available for exhibitions, residencies, commissions, collaborations, and institutional projects.",
  },
  contact_cv: { fr: "Télécharger le CV (PDF)", en: "Download CV (PDF)" },
  contact_portfolio: { fr: "Télécharger le portfolio (PDF)", en: "Download Portfolio (PDF)" },
  contact_name: { fr: "Nom", en: "Name" },
  contact_email: { fr: "Courriel", en: "Email" },
  contact_message: { fr: "Message", en: "Message" },
  contact_send: { fr: "Envoyer", en: "Send Message" },
  contact_thanks: { fr: "Merci — votre message a bien été reçu.", en: "Thank you — your message has been noted." },

  motto: { fr: "Tout est habité.", en: "Everything is inhabited." },
} satisfies Dict;

type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: (k: keyof typeof dict) => string };

const LangCtx = createContext<Ctx>({ lang: "fr", setLang: () => {}, t: (k) => dict[k].fr });

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("fr");
  useEffect(() => {
    const saved = typeof window !== "undefined" ? (localStorage.getItem("mf-lang") as Lang | null) : null;
    if (saved === "fr" || saved === "en") setLangState(saved);
  }, []);
  const setLang = (l: Lang) => {
    setLangState(l);
    if (typeof window !== "undefined") localStorage.setItem("mf-lang", l);
  };
  const t = (k: keyof typeof dict) => dict[k][lang];
  return <LangCtx.Provider value={{ lang, setLang, t }}>{children}</LangCtx.Provider>;
}

export const useLang = () => useContext(LangCtx);
