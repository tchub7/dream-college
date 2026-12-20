"use client";

import React, { useCallback, useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";

import { cn } from "@/lib/utils";
import { authClient } from "@/auth/AuthClient";
import ThemeToggle from "../theme/ThemeToggle";
import { NAV_LINKS } from "./nav.constants";
import { useScrollVisibility } from "./useScrollVisibility";
import { NavBrandTab } from "./NavBrandTab";
import { NavLinksGroup } from "./NavLinksGroup";
import { NavAuthAction } from "./NavAuthAction";
import { MobileNavButton, MobileNavMenu } from "./MobileNav";

function NavigationBar({ children }: { children?: React.ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState<boolean>(false);
  const [isMounted, setisMounted] = useState(false);
  const [isSigningOut, setIsSigningOut] = useState<boolean>(false);

  const pathname = usePathname();
  const router = useRouter();

  const handleCloseMobile = useCallback(() => {
    setMobileOpen(false);
  }, []);

  const handleToggleMobile = useCallback(() => {
    setMobileOpen((prev) => !prev);
  }, []);

  const isNavVisible = useScrollVisibility({ onHide: handleCloseMobile });

  useEffect(() => {
    const timer = setTimeout(() => {
      setisMounted(true);
    }, 0);

    return () => clearTimeout(timer);
  }, []);

  const { data: session, isPending: isSessionLoading } =
    authClient.useSession();

  const isUserLoggedIn: boolean = Boolean(session?.user);

  const handleSignOut = async (): Promise<void> => {
    setIsSigningOut(true);
    try {
      await authClient.signOut();
      router.refresh();
    } catch (error: unknown) {
      // console.error('Sign out error:', error);
    } finally {
      setIsSigningOut(false);
    }
  };

  return (
    <nav
      className={cn(
        "fixed top-8 left-1/2 z-50 mx-auto flex w-full -translate-x-1/2 flex-col items-center px-2 transition-all duration-700 ease-out",
        isNavVisible
          ? "pointer-events-auto translate-y-0 opacity-100"
          : "pointer-events-none -translate-y-16 opacity-0",
      )}
    >
      <div className="absolute top-0 right-5 hidden w-10 items-center justify-center gap-2 xl:flex xl:flex-col">
        <span
          className={cn(
            "dark:text-nav-foreground/80 text-foreground text-xs font-light",
          )}
        >
          Mode
        </span>{" "}
        <ThemeToggle />
      </div>

      <div
        className={cn(
          "bg-nav-active relative flex h-20 w-12/12 min-w-80 flex-col items-center justify-end overflow-hidden rounded-full bg-linear-to-r sm:w-11/12 md:h-21 xl:w-9/12 xl:min-w-280",
        )}
      >
        {/* Top Center Tab (LOGO AND TITLE) */}
        <div
          className={cn(
            "grid w-full grid-cols-[1fr_1fr_1fr] items-center justify-center px-5",
          )}
        >
          {/* left section */}
          <section className={cn("flex items-center justify-between")}>
            <NavLinksGroup
              links={NAV_LINKS.slice(3)}
              pathname={pathname}
              rotateChevronOnActive
            />
          </section>

          {/* Center Brand Tab */}
          <NavBrandTab />

          {/* Right Section */}
          <section
            className={cn(
              "flex items-center justify-end gap-5 xl:justify-evenly",
            )}
          >
            <NavLinksGroup
              links={NAV_LINKS.slice(0, 3)}
              pathname={pathname}
              rotateChevronOnActive
            />

            {/* login */}
            <NavAuthAction
              isMounted={isMounted}
              isSessionLoading={isSessionLoading}
              isUserLoggedIn={isUserLoggedIn}
              isSigningOut={isSigningOut}
              onSignOut={handleSignOut}
            />

            {/* mobile hamburger */}
            <MobileNavButton
              isOpen={mobileOpen}
              onToggle={handleToggleMobile}
            />
          </section>
        </div>

        {/* Bottom Full Bar (hello2) */}
        <span
          className={cn(
            "text-nav-bar-foreground relative z-10 flex w-full items-center justify-center gap-2 bg-blue-900 p-1 py-1.5 text-[10px] font-semibold uppercase sm:gap-6 sm:text-xs sm:tracking-widest md:text-sm",
          )}
        >
          <span>JUNIOR COLLEGE</span>•<span>DEFENCE ACADAMY</span>•
          <span>JEE | NEET | IIT</span>
        </span>
      </div>

      <MobileNavMenu
        isOpen={mobileOpen}
        onClose={handleCloseMobile}
        navLinks={NAV_LINKS}
        pathname={pathname}
        isMounted={isMounted}
        isSessionLoading={isSessionLoading}
        isUserLoggedIn={isUserLoggedIn}
        onSignOut={handleSignOut}
      />
    </nav>
  );
}

export default NavigationBar;
