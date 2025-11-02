export default function Testimonials() {
  const quotes = [
    {
      name: "VP Growth, FinTech",
      text: "Axiom consolidated our toolchain and unlocked compounding improvements. We finally see marketing as a system, not a set of channels.",
    },
    {
      name: "CMO, DevTools Unicorn",
      text: "Month 1: -27% CPL. Month 2: +41% multi-touch pipeline. The agent-based orchestration is the real deal.",
    },
  ];
  return (
    <section id="testimonials" data-animate className="section py-20 md:py-28">
      <div className="grid gap-6 md:grid-cols-2">
        {quotes.map((q) => (
          <div key={q.name} className="glass rounded-xl p-6 md:p-8">
            <p className="text-lg">?{q.text}?</p>
            <p className="mt-4 text-sm text-white/60">{q.name}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
