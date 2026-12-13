import React, { useEffect } from "react";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import MarqueeRibbon from "./components/MarqueeRibbon";
import AboutFeaturesSection from "./components/AboutFeaturesSection";
import HowItWorksSection from "./components/HowItWorksSection";
import AppShowcaseSection from "./components/AppShowcaseSection";
import CtaFooter from "./components/CtaFooter";

function useScrollReveal() {
  useEffect(() => {
    const elements = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return undefined;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -35px 0px" },
    );
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);
}

export default function App() {
  useScrollReveal();
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <MarqueeRibbon />
        <AboutFeaturesSection />
        <HowItWorksSection />
        <AppShowcaseSection />
      </main>
      <CtaFooter />
    </>
  );
}
