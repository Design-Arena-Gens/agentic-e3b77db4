"use client";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import ThreeBackground from "./ThreeBackground";
import { Button } from "./ui/button";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Hero() {
  const rootRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();
      tl.fromTo(
        [".hero-badge", ".hero-title", ".hero-sub", ".hero-ctas"],
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, stagger: 0.15, ease: "power3.out" }
      );

      gsap.utils.toArray("section[data-animate]").forEach((section) => {
        gsap.fromTo(
          section,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: section,
              start: "top 80%",
              once: true,
            },
          }
        );
      });
    }, rootRef);

    const timer = setTimeout(() => {
      const features = document.getElementById("features");
      if (features) features.scrollIntoView({ behavior: "smooth" });
    }, 3800);

    return () => {
      ctx.revert();
      clearTimeout(timer);
    };
  }, []);

  return (
    <header ref={rootRef} className="relative overflow-hidden">
      <ThreeBackground />
      <div className="section pt-24 md:pt-32 pb-24 md:pb-32">
        <div className="mx-auto max-w-3xl text-center">
          <div className="hero-badge inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/80">
            <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-white/70" />
            Powered by real-time AI insights
          </div>

          <motion.h1
            className="hero-title mt-6 text-4xl font-semibold tracking-tight md:text-6xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Marketing that learns, adapts, and scales with you
          </motion.h1>

          <p className="hero-sub mt-5 text-white/70 md:text-lg">
            Axiom turns fragmented B2B funnels into a single, autonomous growth engine.
            Predict, personalize, and convert with cinematic precision.
          </p>

          <div className="hero-ctas mt-10 flex items-center justify-center gap-3">
            <Button className="shadow-glass" size="lg">
              Start free trial
            </Button>
            <Button variant="outline" size="lg">
              Book a demo
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
