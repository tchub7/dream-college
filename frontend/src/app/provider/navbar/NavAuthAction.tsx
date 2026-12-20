"use client";

import Link from "next/link";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface NavAuthActionProps {
  isMounted: boolean;
  isSessionLoading: boolean;
  isUserLoggedIn: boolean;
  isSigningOut: boolean;
  onSignOut: () => Promise<void>;
}

export function NavAuthAction({
  isMounted,
  isSessionLoading,
  isUserLoggedIn,
  isSigningOut,
  onSignOut,
}: NavAuthActionProps) {
  return (
    <div className="relative z-30 flex shrink-0 items-center">
      {!isMounted || isSessionLoading ? (
        <div className="hidden h-9 w-18 items-center justify-center xl:flex">
          <Loader2 className="text-muted-foreground size-4 animate-spin" />
        </div>
      ) : isUserLoggedIn ? (
        <Button
          type="button"
          onClick={onSignOut}
          disabled={isSigningOut}
          className={cn(
            "bg-destructive text-destructive-foreground hover:bg-destructive/90 hidden cursor-pointer rounded-lg px-3 py-2 text-sm font-semibold shadow-sm transition-all hover:shadow-md xl:flex",
            "items-center gap-2 disabled:cursor-not-allowed disabled:opacity-70",
          )}
        >
          {isSigningOut ? (
            <>
              <Loader2 className="size-4 animate-spin" />
              Signing out...
            </>
          ) : (
            "Logout"
          )}
        </Button>
      ) : (
        <Link
          href="/auth/signup"
          className={cn(
            "hidden cursor-pointer items-center justify-center rounded-full px-5 py-2 text-sm font-semibold shadow-sm transition-all duration-200 xl:flex",
            "bg-cta-enroll text-cta-enroll-foreground hover:shadow-md active:scale-95",
          )}
        >
          Login
        </Link>
      )}
    </div>
  );
}
