export interface SectionMeta {
  id: string;
  index: string;
  label: string;
}

export const HOME_SECTIONS = [
  {
    id: "home",
    index: "01",
    label: "Overview",
  },
  {
    id: "milestones",
    index: "02",
    label: "Our Milestones",
  },
  {
    id: "campus",
    index: "03",
    label: "Campus & Hostel",
  },
  {
    id: "monitoring",
    index: "04",
    label: "Monitoring & Growth",
  },
  {
    id: "dsat",
    index: "05",
    label: "DSAT Admissions",
  },
] satisfies SectionMeta[];
