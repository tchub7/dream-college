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
  if (!isMounted || isSessionLoading) {
    return (
      <div className="hidden h-9 w-[76px] items-center justify-center xl:flex">
        <Loader2
          aria-label="Loading session"
          className="text-muted-foreground size-4 animate-spin"
        />
      </div>
    );
  }

  if (isUserLoggedIn) {
    return (
      <Button
        type="button"
        variant="destructive"
        onClick={onSignOut}
        disabled={isSigningOut}
        className={cn(
          "hidden h-9 rounded-full px-5 text-sm font-semibold",
          "shadow-sm transition-all duration-200",
          "hover:shadow-md active:scale-[0.97]",
          "focus-visible:ring-destructive focus-visible:ring-2",
          "focus-visible:ring-offset-2 xl:flex",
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
    );
  }

  return (
    <Button
      className={cn(
        "hidden h-9 rounded-full px-5 text-sm font-semibold xl:flex",
        "bg-cta-enroll text-cta-enroll-foreground",
        "hover:bg-cta-enroll-hover",
        "shadow-sm transition-all duration-200",
        "hover:shadow-md active:scale-[0.97]",
        "focus-visible:ring-ring focus-visible:ring-2",
        "focus-visible:ring-offset-2",
      )}
    >
      <Link href="/auth/login">Login</Link>
    </Button>
  );
}
