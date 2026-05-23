export function PageHero({ kicker, title, children }) {
  return (
    <section className="page-hero reveal visible">
      <p className="section-kicker">{kicker}</p>
      <h1>{title}</h1>
      <p>{children}</p>
    </section>
  );
}
