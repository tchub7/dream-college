import type { ReactNode } from "react";

import { cn } from "@/lib/utils";
import type { SectionMeta } from "./section.config";

interface SectionWrapperProps {
  meta: SectionMeta;
  className: string;
  children: ReactNode;
}

export default function SectionWrapper({
  meta,
  className,
  children,
}: SectionWrapperProps) {
  return (
    <section
      id={meta.id}
      aria-labelledby={`${meta.id}-heading`}
      className={cn(
        "group/section relative w-full",
        "border-border/30 border-b last:border-b-0",
        className,
      )}
    >
      {children}
    </section>
  );
}
