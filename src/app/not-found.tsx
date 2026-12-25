import Link from "next/link";
import { ArrowLeft, ShieldAlert } from "lucide-react";

import { cn } from "@/lib/utils";

export default function NotFound() {
  return (
    <main className="bg-background text-foreground flex min-h-[80vh] flex-col items-center justify-center px-6 text-center">
      <div className="bg-brand-red/10 text-brand-red mb-6 flex size-16 items-center justify-center rounded-2xl">
        <ShieldAlert size={30} />
      </div>

      <span className="text-brand-red font-mono text-sm font-bold tracking-[0.3em]">
        ERROR 404
      </span>

      <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-5xl">
        Page Not Found
      </h1>

      <p className="text-muted-foreground mt-4 max-w-md text-sm leading-relaxed sm:text-base">
        The page you are looking for doesn&apos;t exist or may have been moved.
        Please return to our homepage.
      </p>

      <Link
        href="/"
        className={cn(
          "bg-primary text-primary-foreground mt-8 inline-flex items-center gap-2",
          "rounded-xl px-5 py-3 text-sm font-semibold",
          "hover:bg-primary-hover transition-all duration-300",
        )}
      >
        <ArrowLeft size={16} />
        Back to Home
      </Link>
    </main>
  );
}
