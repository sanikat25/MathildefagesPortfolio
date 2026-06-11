import w1 from "@/assets/w1-surimpression.jpg";
import w2 from "@/assets/w2-autoportrait.jpg";
import w3 from "@/assets/w3-sous-les-cieux.jpg";
import w4 from "@/assets/w4-roche.jpg";
import w5 from "@/assets/w5-twist.jpg";
import w6 from "@/assets/w6-maniere.jpg";
import w7 from "@/assets/w7-fragmentes.jpg";
import w8 from "@/assets/w8-wall.jpg";
import w9 from "@/assets/w9-tchernobyl.jpg";
import w10 from "@/assets/w10-culbuto.jpg";
import w11 from "@/assets/w11-exsitu.jpg";

export type Work = {
  slug: string;
  title: string;
  medium: string;
  size?: string;
  year: string;
  location?: string;
  description: string;
  context?: string;
  image: string;
  span?: "tall" | "wide" | "regular";
};

export const works: Work[] = [
  {
    slug: "surimpression",
    title: "Surimpression",
    medium: "Etching",
    size: "30 × 25 cm",
    year: "2014",
    description:
      "Atmospheric engraved landscape, marked by superposition, fragile lines, and dreamlike light.",
    image: w1,
    span: "tall",
  },
  {
    slug: "auto-portrait",
    title: "Auto-portrait",
    medium: "Lithography stone",
    size: "37 × 27 cm",
    location: "Iceland",
    year: "2011",
    description:
      "Black and white lithographic landscape studies exploring self-image through remote terrain, sky, and shadow.",
    image: w2,
    span: "regular",
  },
  {
    slug: "sous-les-cieux",
    title: "Sous les Cieux",
    medium: "Wood engraving / sculptural printing device",
    size: "1.50 m × 1 m × 50 cm",
    year: "2018",
    description:
      "Six engraved wooden cubes function as interchangeable printing plates and sculptural forms — turning images of the sky into volume.",
    context:
      "The work reveals the printing plate as both image and object: a quiet device for rearranging the heavens.",
    image: w3,
    span: "wide",
  },
  {
    slug: "roche-mysterieuse",
    title: "Roche mystérieuse",
    medium: "Lithography",
    size: "56 × 38 cm",
    year: "2019",
    description:
      "A vivid lithographic landscape where rock, vegetation, and light merge into an unstable image.",
    image: w4,
    span: "tall",
  },
  {
    slug: "twist-the-eyes",
    title: "Twist the Eyes",
    medium: "Exhibition installation",
    location: "Musée d’Ussel",
    year: "2019",
    description:
      "Exhibition view combining prints, large-scale graphic works, and sculptural engraved elements.",
    image: w5,
    span: "wide",
  },
  {
    slug: "maniere-noire",
    title: "Manière Noire",
    medium: "Lithography series",
    location: "Musée d’Ussel",
    year: "2019",
    description:
      "A series exploring storm, darkness, and light through a black-ground technique.",
    image: w6,
    span: "tall",
  },
  {
    slug: "paysages-fragmentes",
    title: "Paysages Fragmentés",
    medium: "Lithography",
    size: "56 × 38 cm",
    year: "2019",
    description:
      "Fragmented landscapes rendered through intense black-and-white textures.",
    image: w7,
    span: "regular",
  },
  {
    slug: "wall-drawing-2",
    title: "Wall Drawing #2",
    medium: "In-situ mural drawing",
    location: "Kyiv",
    year: "2019",
    description:
      "A moving landscape left on architectural spaces that are neither under demolition nor construction, transforming urban borders into poetic surfaces.",
    image: w8,
    span: "wide",
  },
  {
    slug: "tchernobyl-memories",
    title: "Tchernobyl Memories",
    medium: "Drawing with acetone",
    year: "2023",
    description:
      "A spectral series of images connected to memory, ruin, vegetation, and fragile architectural traces.",
    image: w9,
    span: "tall",
  },
  {
    slug: "culbuto",
    title: "Culbuto",
    medium: "Collective installation",
    location: "Ad Hoc, La Station, Nice",
    year: "2015",
    description:
      "A collaborative work with Le Collectif Culbuto exploring movement, living matter, landscape, technique, and oscillation.",
    image: w10,
    span: "regular",
  },
  {
    slug: "ex-situ-in-vito",
    title: "Ex situ in vito",
    medium: "Installation, sodium lamps, watering system",
    size: "7 m × 3 m",
    location: "MAMAC",
    year: "2014",
    description:
      "A living landscape sample preserved and displayed as a modular autonomous system, combining vegetation, time, conservation, and experimentation.",
    image: w11,
    span: "wide",
  },
];

export const getWork = (slug: string) => works.find((w) => w.slug === slug);
export const getAdjacent = (slug: string) => {
  const i = works.findIndex((w) => w.slug === slug);
  return {
    prev: i > 0 ? works[i - 1] : works[works.length - 1],
    next: i < works.length - 1 ? works[i + 1] : works[0],
  };
};
