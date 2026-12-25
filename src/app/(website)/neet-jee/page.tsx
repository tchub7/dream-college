import AcademicHeroSection from "../[force]/components/AcademicHeroSection";
import { ACADEMIC_HERO_DATA } from "../[force]/components/ForceData";

export default function NeetJeePage() {
  return (
    <main>
      <AcademicHeroSection
        data={[ACADEMIC_HERO_DATA.neet, ACADEMIC_HERO_DATA.jee]}
      />
    </main>
  );
}
