const sections = [
  {
    id: "about",
    title: "About",
    body: "Destiny Matrix is a structured workspace for numerology products: auth, saved readings, and API-ready endpoints so your engine can ship without rebuilding the shell.",
  },
  {
    id: "blog",
    title: "Blog",
    body: "Articles on chart interpretation, compatibility overlays, and child-safe readings will live here — wire your CMS or MDX routes when you are ready.",
  },
  {
    id: "reviews",
    title: "Review",
    body: "Replace this block with testimonials, ratings, or quotes from readers once you have social proof.",
  },
] as const;

export function LandingAnchorSections() {
  return (
    <div className="border-b bg-muted/10">
      {sections.map((s) => (
        <section
          key={s.id}
          id={s.id}
          className="scroll-mt-[4.5rem] border-b border-border/50 py-14 last:border-b-0 sm:py-16"
        >
          <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
            <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">{s.title}</h2>
            <p className="mt-3 text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base">{s.body}</p>
          </div>
        </section>
      ))}
    </div>
  );
}
