import { notFound } from "next/navigation";

import IndianArmyPage from "../components/IndianArmyPage";
import IndianNavyPage from "../components/IndianNavyPage";
import IndianAirForcePage from "../components/IndianAirforcePage";

const FORCE_PAGES = {
  army: IndianArmyPage,
  navy: IndianNavyPage,
  airforce: IndianAirForcePage,
} as const;

type ForceSlug = keyof typeof FORCE_PAGES;

interface PageProps {
  params: Promise<{
    force: string;
  }>;
}

// Generate all known force routes during build time.
export function generateStaticParams(): Array<{ force: ForceSlug }> {
  return [{ force: "army" }, { force: "navy" }, { force: "airforce" }];
}

export default async function ForcePage({ params }: PageProps) {
  const { force } = await params;

  if (!Object.hasOwn(FORCE_PAGES, force)) {
    notFound();
  }

  const Page = FORCE_PAGES[force as ForceSlug];

  return <Page />;
}
