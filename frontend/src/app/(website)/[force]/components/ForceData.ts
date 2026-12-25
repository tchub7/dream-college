import { Anchor, Plane, ShieldCheck } from "lucide-react";
import type { ForceHeroConfig } from "./ForceHeroSection";

export type ForceKey = "army" | "navy" | "airforce";

export const FORCE_HERO_DATA: Record<ForceKey, ForceHeroConfig> = {
  army: {
    id: "army",
    badgeText: "Dream Defence Academy · Indian Army",
    titlePrimary: "A dream in uniform.",
    titleHighlight: "A future of purpose.",
    description:
      "A career in the Indian Army begins long before the uniform. It takes commitment, preparation and the discipline to keep moving forward—one day at a time.",
    primaryCta: { label: "Explore preparation", href: "#preparation" },
    secondaryCta: { label: "The meaning of the uniform", href: "#the-uniform" },
    highlights: [
      { label: "DISCIPLINE", detail: "Build the habit" },
      { label: "PREPARATION", detail: "Respect the process" },
      { label: "SERVICE", detail: "Know the purpose" },
    ],
    image: {
      src: "/images/army/army-rise-with-honour.webp",
      alt: "Indian Army aspirant in camouflage uniform standing with confidence, with the Indian flag in the background",
      captionEyebrow: "01 · The Aspiration",
      captionTitle: "Rise with honour.",
      icon: ShieldCheck,
    },
    scrollHref: "#the-uniform",
  },
  navy: {
    id: "navy",
    badgeText: "Dream Defence Academy · Indian Navy",
    titlePrimary: "Guard the seas.",
    titleHighlight: "Lead with pride.",
    description:
      "A career in the Indian Navy calls for clarity, composure and the will to serve beyond the horizon. Prepare with discipline—one focused step at a time.",
    primaryCta: { label: "Explore preparation", href: "#preparation" },
    secondaryCta: { label: "The meaning of the uniform", href: "#the-uniform" },
    highlights: [
      { label: "COURAGE", detail: "Stand steady" },
      { label: "COMMITMENT", detail: "Stay dedicated" },
      { label: "COMRADESHIP", detail: "Move as one" },
    ],
    image: {
      src: "/images/navy/navy-pride-at-sunset.png",
      alt: "Indian Navy officer in white uniform standing with confidence near a warship and the Indian flag at sunset",
      captionEyebrow: "01 · The Aspiration",
      captionTitle: "Honour on the horizon.",
      icon: Anchor,
    },
    scrollHref: "#the-uniform",
  },
  airforce: {
    id: "airforce",
    badgeText: "Dream Defence Academy · Indian Air Force",
    titlePrimary: "Touch the sky.",
    titleHighlight: "With glory.",
    description:
      "A career in the Indian Air Force demands sharpness, courage and the discipline to aim higher than ordinary. Prepare with focus—one mission-ready step at a time.",
    primaryCta: { label: "Explore preparation", href: "#preparation" },
    secondaryCta: { label: "The meaning of the uniform", href: "#the-uniform" },
    highlights: [
      { label: "MISSION", detail: "Stay focused" },
      { label: "INTEGRITY", detail: "Lead by example" },
      { label: "EXCELLENCE", detail: "Rise above" },
    ],
    image: {
      src: "/images/airforce/airforce-pride-at-sunset.png",
      alt: "Indian Air Force officer standing with confidence alongside a fighter jet and the Indian flag at sunset",
      captionEyebrow: "01 · The Aspiration",
      captionTitle: "Built for the skies.",
      icon: Plane,
    },
    scrollHref: "#the-uniform",
  },
};
