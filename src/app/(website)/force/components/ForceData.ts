import type { ForceHeroConfig } from "./ForceHeroSection";

export type ForceKey = "army" | "navy" | "airforce";

export const FORCE_HERO_DATA: Record<ForceKey, ForceHeroConfig> = {
  army: {
    id: "army",
    layout: "content-left",
    badgeText: "Dream Defence Academy · Indian Army",
    titleStart: "From a ",
    titleHighlight: "Dream",
    titleEnd: " to the Pride of a Nation.",
    description:
      "A career in the Indian Army begins long before the uniform. It takes commitment, preparation and the discipline to keep moving forward—one day at a time.",
    ctaPrompt: "Know more about Agniveer",
    primaryCta: {
      label: "Explore",
      href: "#agniveer",
    },
    highlights: [
      { label: "DISCIPLINE", detail: "Build the habit" },
      { label: "PREPARATION", detail: "Respect the process" },
      { label: "SERVICE", detail: "Know the purpose" },
    ],
    image: {
      src: "/images/army/army-rise-with-honour.jpg",
      alt: "Indian Army aspirant in camouflage uniform standing with confidence, with the Indian flag in the background",
      captionEyebrow: "The Aspiration",
      captionTitle: "Rise with honour.",
      icon: "shield",
    },
    scrollHref: "#the-uniform",
  },
  navy: {
    id: "navy",
    layout: "content-right",
    badgeText: "Dream Defence Academy · Indian Navy",
    titleStart: "From a ",
    titleHighlight: "Dream",
    titleEnd: " to the Pride of a Nation.",
    description:
      "A career in the Indian Navy calls for clarity, composure and the will to serve beyond the horizon. Prepare with discipline—one focused step at a time.",
    ctaPrompt: "Know more about the Indian Navy",
    primaryCta: {
      label: "Explore",
      href: "#navy",
    },
    highlights: [
      { label: "COURAGE", detail: "Stand steady" },
      { label: "COMMITMENT", detail: "Stay dedicated" },
      { label: "COMRADESHIP", detail: "Move as one" },
    ],
    image: {
      src: "/images/navy/navy-pride-at-sunset.jpg",
      alt: "Indian Navy officer in white uniform standing with confidence near a warship and the Indian flag at sunset",
      captionEyebrow: "The Aspiration",
      captionTitle: "Honour on the horizon.",
      icon: "anchor",
    },
    scrollHref: "#the-uniform",
  },
  airforce: {
    id: "airforce",
    layout: "content-left",
    badgeText: "Dream Defence Academy · Indian Air Force",
    titleStart: "From a ",
    titleHighlight: "Dream",
    titleEnd: " to the Pride of a Nation.",
    description:
      "A career in the Indian Air Force demands sharpness, courage and the discipline to aim higher than ordinary. Prepare with focus—one mission-ready step at a time.",
    ctaPrompt: "Know more about the Indian Air Force",
    primaryCta: {
      label: "Explore",
      href: "#airforce",
    },
    highlights: [
      { label: "MISSION", detail: "Stay focused" },
      { label: "INTEGRITY", detail: "Lead by example" },
      { label: "EXCELLENCE", detail: "Rise above" },
    ],
    image: {
      src: "/images/airforce/airforce-pride-at-sunset.jpg",
      alt: "Indian Air Force officer standing with confidence alongside a fighter jet and the Indian flag at sunset",
      captionEyebrow: "The Aspiration",
      captionTitle: "Built for the skies.",
      icon: "plane",
    },
    scrollHref: "#the-uniform",
  },
};

/* -------------------------------------------------------------------------- */
/*                            ACADEMIC HERO DATA                              */
/* -------------------------------------------------------------------------- */

export interface AcademicHeroConfig {
  id: "neet" | "jee";
  badge: string;
  title: string;
  subtitle: string;
  description: string;

  subjects: readonly string[];

  image: {
    src: string;
    alt: string;
  };

  cta: {
    label: string;
    href: string;
  };

  accent: "medical" | "engineering";
}

export const ACADEMIC_HERO_DATA: Record<AcademicHeroConfig["id"], AcademicHeroConfig> =
  {
    neet: {
      id: "neet",

      badge: "MEDICAL ENTRANCE",

      title: "Your Dream of Becoming a Doctor Starts Here.",

      subtitle: "NEET UG",

      description:
        "Build strong concepts, develop scientific understanding and prepare yourself for a future dedicated to saving lives.",

      subjects: ["Physics", "Chemistry", "Biology"],

      image: {
        src: "/images/jee-neet/jee-neet.jpg",
        alt: "Indian medical aspirant wearing a white coat with a stethoscope",
      },

      cta: {
        label: "Explore NEET",
        href: "#neet",
      },

      accent: "medical",
    },

    jee: {
      id: "jee",

      badge: "ENGINEERING ENTRANCE",

      title: "Build Your Future Through Engineering.",

      subtitle: "JEE MAIN & ADVANCED",

      description:
        "Develop analytical thinking, master fundamental concepts and prepare for your journey towards India's leading engineering institutions.",

      subjects: ["Physics", "Chemistry", "Mathematics"],

      image: {
        src: "/images/jee-neet/jee-neet.jpg",
        alt: "Indian engineering aspirant holding engineering entrance preparation books",
      },

      cta: {
        label: "Explore JEE",
        href: "#jee",
      },

      accent: "engineering",
    },
  };
