import { Button } from "./ui/button";

export default function Pricing() {
  const tiers = [
    {
      name: "Starter",
      price: "$0",
      tagline: "Up to 5k events/mo",
      features: ["Email & ads orchestration", "Basic insights", "Community support"],
      cta: "Get started",
    },
    {
      name: "Growth",
      price: "$299",
      tagline: "Up to 250k events/mo",
      features: ["Full agent automation", "Predictive segments", "Priority support"],
      cta: "Start trial",
      highlighted: true,
    },
    {
      name: "Enterprise",
      price: "Custom",
      tagline: "Volume & SSO",
      features: ["SLA & SSO", "VPC & SOC2", "White-glove onboarding"],
      cta: "Talk to sales",
    },
  ];

  return (
    <section id="pricing" data-animate className="section py-20 md:py-28">
      <div className="grid gap-6 md:grid-cols-3">
        {tiers.map((t) => (
          <div
            key={t.name}
            className={`glass rounded-xl p-6 md:p-8 ${t.highlighted ? "ring-1 ring-white/20" : ""}`}
          >
            <div className="flex items-baseline justify-between">
              <h3 className="text-xl font-semibold">{t.name}</h3>
              <div className="text-2xl font-semibold">{t.price}</div>
            </div>
            <p className="mt-2 text-white/70">{t.tagline}</p>
            <ul className="mt-6 space-y-2 text-white/80">
              {t.features.map((f) => (
                <li key={f} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-white/80" /> {f}
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <Button className="w-full" variant={t.highlighted ? "default" : "outline"}>{t.cta}</Button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
