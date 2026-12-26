import Image from "next/image";
import { cn } from "@/lib/utils";

interface DreamLogoProps {
  className?: string;
  width?: number;
  height?: number;
  priority?: boolean;
}

export default function DreamLogo({
  className,
  width = 180,
  height = 42,
  priority = true,
}: DreamLogoProps) {
  return (
    <div
      className={cn(
        "relative flex items-center justify-center",
        "rounded-2xl p-1",

        // // Theme-aware neumorphism
        "bg-white",

        // // Light theme shadows
        // "shadow-[5px_5px_10px_rgba(15,36,77,0.10),-5px_-5px_10px_rgba(255,255,255,0.9)]",

        // // Dark theme shadows
        // "dark:shadow-[5px_5px_10px_rgba(0,0,0,0.35),-5px_-5px_10px_rgba(255,255,255,0.025)]",

        // // Interaction
        // "transition-shadow duration-300",
        // "hover:shadow-[inset_3px_3px_6px_rgba(15,36,77,0.10),inset_-3px_-3px_6px_rgba(255,255,255,0.8)]",

        // "dark:hover:shadow-[inset_3px_3px_6px_rgba(0,0,0,0.35),inset_-3px_-3px_6px_rgba(255,255,255,0.025)]",

        className,
      )}
    >
      <Image
        src="/college-logo/dream-logo-banner-15.svg"
        alt="Dream Defence Academy"
        width={width}
        height={height}
        priority={priority}
        unoptimized
        className="h-auto w-full object-contain"
      />
    </div>
  );
}
