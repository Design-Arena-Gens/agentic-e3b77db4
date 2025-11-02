export default function Features() {
  const items = [
    {
      title: "Autonomous Orchestration",
      desc: "Coordinate ads, email, and web with AI agents that optimize in real time.",
    },
    {
      title: "Predictive Targeting",
      desc: "Shift budget to segments that will convert next using probabilistic lifts.",
    },
    {
      title: "Creative Intelligence",
      desc: "Auto-generate and test variants with human-quality tone control.",
    },
  ];
  return (
    <section id="features" data-animate className="section py-20 md:py-28">
      <div className="grid gap-6 md:grid-cols-3">
        {items.map((it) => (
          <div key={it.title} className="glass rounded-xl p-6 md:p-8">
            <h3 className="text-xl font-semibold">{it.title}</h3>
            <p className="mt-3 text-white/70">{it.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
