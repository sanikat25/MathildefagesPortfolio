import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";
import { getAdjacent, getWork, works } from "@/lib/works";

export const Route = createFileRoute("/work/$slug")({
  loader: ({ params }) => {
    const work = getWork(params.slug);
    if (!work) throw notFound();
    return { work };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.work.title} — Mathilde Fages` },
          { name: "description", content: loaderData.work.description },
          { property: "og:title", content: `${loaderData.work.title} — Mathilde Fages` },
          { property: "og:description", content: loaderData.work.description },
          { property: "og:image", content: loaderData.work.image },
          { property: "twitter:image", content: loaderData.work.image },
        ]
      : [],
  }),
  notFoundComponent: () => (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center">
        <p className="eyebrow mb-3">— 404</p>
        <h1 className="display text-5xl mb-6">Work not found</h1>
        <Link to="/" className="link-quiet">Return home</Link>
      </div>
    </div>
  ),
  errorComponent: () => (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center">
        <p className="eyebrow mb-3">— Error</p>
        <h1 className="display text-4xl mb-6">Something went wrong.</h1>
        <Link to="/" className="link-quiet">Return home</Link>
      </div>
    </div>
  ),
  component: WorkDetail,
});

function WorkDetail() {
  const { work } = Route.useLoaderData();
  const { prev, next } = getAdjacent(work.slug);
  const index = works.findIndex((w) => w.slug === work.slug);

  return (
    <div className="bg-background text-foreground grain-fixed">
      <Nav />

      <article className="pt-32 md:pt-40">
        <div className="px-6 md:px-12 mx-auto max-w-[1600px]">
          <Reveal>
            <div className="flex items-baseline justify-between mb-12">
              <Link
                to="/"
                hash="work"
                className="text-[12px] tracking-[0.2em] uppercase link-quiet text-foreground/70"
              >
                ← Back to works
              </Link>
              <span className="eyebrow">
                {String(index + 1).padStart(2, "0")} / {String(works.length).padStart(2, "0")}
              </span>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <div className="mb-16 md:mb-24">
              <p className="eyebrow mb-4">{work.medium}</p>
              <h1 className="display text-5xl md:text-8xl">
                {work.title}
              </h1>
            </div>
          </Reveal>
        </div>

        <Reveal delay={140}>
          <div className="px-6 md:px-12">
            <div className="mx-auto max-w-[1400px] overflow-hidden bg-soft/40">
              <img
                src={work.image}
                alt={work.title}
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        </Reveal>

        <div className="px-6 md:px-12 mx-auto max-w-[1400px] mt-20 md:mt-28 grid grid-cols-1 md:grid-cols-12 gap-12">
          <Reveal className="md:col-span-4">
            <dl className="space-y-6 text-sm">
              <div>
                <dt className="eyebrow mb-1">Year</dt>
                <dd className="font-serif text-2xl text-foreground/85">{work.year}</dd>
              </div>
              <div>
                <dt className="eyebrow mb-1">Medium</dt>
                <dd className="font-serif text-xl text-foreground/85 italic font-light">{work.medium}</dd>
              </div>
              {work.size && (
                <div>
                  <dt className="eyebrow mb-1">Dimensions</dt>
                  <dd className="font-serif text-xl text-foreground/85">{work.size}</dd>
                </div>
              )}
              {work.location && (
                <div>
                  <dt className="eyebrow mb-1">Location</dt>
                  <dd className="font-serif text-xl text-foreground/85 italic font-light">{work.location}</dd>
                </div>
              )}
            </dl>
          </Reveal>

          <Reveal className="md:col-span-7 md:col-start-6" delay={120}>
            <p className="font-serif text-2xl md:text-3xl leading-snug text-foreground/85 italic font-light">
              {work.description}
            </p>
            {work.context && (
              <p className="mt-8 font-serif text-lg text-foreground/70 leading-relaxed">
                {work.context}
              </p>
            )}
          </Reveal>
        </div>

        {/* Prev / Next */}
        <div className="px-6 md:px-12 mx-auto max-w-[1600px] mt-32 md:mt-48 grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 border-t border-foreground/15 pt-12">
          {[
            { label: "Previous", work: prev },
            { label: "Next", work: next },
          ].map(({ label, work: w }, i) => (
            <Link
              key={w.slug}
              to="/work/$slug"
              params={{ slug: w.slug }}
              className={`group block ${i === 1 ? "md:text-right" : ""}`}
            >
              <p className="eyebrow mb-4">— {label}</p>
              <div
                className={`flex gap-6 items-center ${
                  i === 1 ? "md:flex-row-reverse" : ""
                }`}
              >
                <div className="w-28 h-28 md:w-36 md:h-36 overflow-hidden bg-soft/40 flex-shrink-0">
                  <img
                    src={w.image}
                    alt={w.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                  />
                </div>
                <div>
                  <h3 className="font-serif text-2xl md:text-3xl italic font-light text-foreground">
                    {w.title}
                  </h3>
                  <p className="mt-1 text-sm text-foreground/60">
                    {w.medium} · {w.year}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </article>

      <Footer />
    </div>
  );
}
