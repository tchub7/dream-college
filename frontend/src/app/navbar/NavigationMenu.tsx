"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Menu, X, Loader2 } from "lucide-react";
import React, { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

import Image from "next/image";

import { Button } from "@/components/ui/button";
import { authClient } from "@/auth/AuthClient";
import ThemeToggle from "../provider/theme/ThemeToggle";

interface NavLinkItem {
  name: string;
  href: string;
}
const SCROLL_CONFIG = {
  /** Minimum px scroll delta before toggling visibility (frequency) */
  frequency: 40,
  /** Always show navbar when scrollY is within this px from top */
  topOffset: 75,
  /**
   * false (default): scroll down hides navbar, scroll up shows navbar.
   * true: scroll up hides navbar, scroll down shows navbar.
   */
  reverseDirection: false,
} as const;

const NAV_LINKS: readonly NavLinkItem[] = [
  { name: "About", href: "/about" },
  { name: "Courses", href: "/courses" },
  { name: "Gallery", href: "/gallery" },
  { name: "Notifications", href: "/notifications" },
  { name: "Career", href: "/career" },
  { name: "Contact", href: "/contact" },
  { name: "Profile", href: "/profile" },
];

export default function NavigationMenu({
  children,
}: {
  children?: React.ReactNode;
}) {
  const [mobileOpen, setMobileOpen] = useState<boolean>(false);

  const pathname = usePathname();
  const router = useRouter();
  const [isMounted, setisMounted] = useState(false);
  const [isSigningOut, setIsSigningOut] = useState<boolean>(false);

  // navigation slider
  const [isNavVisible, setIsNavVisible] = useState<boolean>(true);
  const lastScrollYRef = useRef<number>(0);
  const accumulatedDeltaRef = useRef<number>(0);

  useEffect(() => {
    lastScrollYRef.current = window.scrollY;

    const handleScroll = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastScrollYRef.current;
      lastScrollYRef.current = currentY;

      // Near top of page -> always show navbar
      if (currentY <= SCROLL_CONFIG.topOffset) {
        accumulatedDeltaRef.current = 0;
        setIsNavVisible(true);
        return;
      }

      // Accumulate movement in the same direction until `frequency` is crossed
      if (
        (delta > 0 && accumulatedDeltaRef.current < 0) ||
        (delta < 0 && accumulatedDeltaRef.current > 0)
      ) {
        accumulatedDeltaRef.current = 0;
      }

      accumulatedDeltaRef.current += delta;

      if (Math.abs(accumulatedDeltaRef.current) < SCROLL_CONFIG.frequency) {
        return;
      }

      const scrolledDown = accumulatedDeltaRef.current > 0;
      const shouldHide = SCROLL_CONFIG.reverseDirection
        ? !scrolledDown
        : scrolledDown;

      setIsNavVisible(!shouldHide);
      if (shouldHide) {
        setMobileOpen(false);
      }
      accumulatedDeltaRef.current = 0;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  // navigation end

  // timeout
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
    setIsSigningOut(true); // Loading start
    try {
      await authClient.signOut();
      router.refresh();
    } catch (error: unknown) {
      // console.error('Sign out error:', error);
    } finally {
      setIsSigningOut(false); // Loading stop
    }
  };

  return (
    <nav
      className={cn(
        "fixed top-10 left-1/2 z-50 mx-auto flex w-full -translate-x-1/2 flex-col items-center transition-all duration-700 ease-out",
        isNavVisible
          ? "pointer-events-auto translate-y-0 opacity-100"
          : "pointer-events-none -translate-y-16 opacity-0",
      )}
    >
      {children}
      {/*_______________________ NAVBAR MAIN CONTAINER _______________________*/}
      <div
        className={cn(
          "w-10/12 min-w-90 rounded-full",
          "bg-navbar text-white",
          "shadow-md backdrop-blur-md",
          "transition-all",
        )}
      >
        <section
          className={cn(
            "relative mx-auto flex h-14 w-full items-center justify-between md:px-8",
          )}
        >
          {/*_______________________ LOGO _______________________*/}
          <div className="relative z-30 flex h-full shrink-0 items-center">
            <Link
              href="/"
              className="relative flex h-full items-center gap-2 rounded-full pr-2 pl-1 sm:gap-2.5 sm:pl-1.5"
            >
              <div className="flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-full p-0.5 sm:size-16">
                <Image
                  src="/college-logo/dream-logo.png"
                  alt="Dream Educational Institution Logo"
                  width={80}
                  height={80}
                  priority
                  className="size-16 object-contain"
                />
              </div>

              <div className="text-navbar-foreground flex h-full flex-col items-start justify-center leading-none select-none">
                <span className="font-mona scale-y-120 transform-gpu text-sm font-black tracking-wider uppercase sm:text-lg sm:tracking-widest">
                  <span className={cn("text-yellow-50")}>DREAM</span> DEFENCE
                  ACADEMY
                </span>

                <div className="mt-0.75 flex w-full items-center text-[8px] font-semibold tracking-widest uppercase sm:text-[9px]">
                  <span className="inline-flex grow items-center justify-center bg-green-600/40 px-0.75 py-1 whitespace-nowrap text-white">
                    JUNIOR COLLEGE
                  </span>
                  <span className="inline-flex grow items-center justify-center bg-rose-600/40 px-0.75 py-1 whitespace-nowrap text-white">
                    JEE · NEET · EAPCET
                  </span>
                  <span className="inline-flex grow items-center justify-center bg-yellow-400/50 px-0.75 py-1 whitespace-nowrap text-white">
                    NDA
                  </span>
                </div>
              </div>
            </Link>
          </div>

          {/*_______________________ DESKTOP LINKS (MIDDLE) _______________________*/}
          <div className="relative z-20 hidden h-full flex-1 items-center justify-center gap-8 xl:flex">
            {NAV_LINKS.map((link: NavLinkItem) => {
              const isActive: boolean = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "flex h-[80%] items-center px-1 text-sm font-medium transition-colors outline-none",
                    "hover:border-primary/20 hover:text-zinc-300",
                    isActive ? "font-semibold text-zinc-300" : "text-zinc-50",
                  )}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>

          {/*_______________________ END ACTIONS (RIGHT) _______________________*/}
          <div className="relative z-30 flex shrink-0 items-center gap-2 sm:gap-3">
            <div className="hidden xl:flex">
              <ThemeToggle />
            </div>

            {!isMounted || isSessionLoading ? (
              <div className="hidden h-9 w-18 items-center justify-center xl:flex">
                <Loader2 className="text-muted-foreground size-4 animate-spin" />
              </div>
            ) : isUserLoggedIn ? (
              <Button
                type="button"
                onClick={handleSignOut}
                disabled={isSigningOut}
                className={cn(
                  "bg-destructive text-destructive-foreground hover:bg-destructive/90 hidden cursor-pointer rounded-lg px-4 py-2 text-sm font-semibold shadow-sm transition-all hover:shadow-md xl:flex",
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
                  "hidden cursor-pointer items-center justify-center rounded-lg px-4 py-2 text-sm font-semibold shadow-sm transition-all",
                  "bg-cta text-cta-foreground hover:bg-cta-hover hover:text-cta-hover-foreground hover:shadow-md xl:flex",
                  "active:bg-cta-hover active:text-cta-hover-foreground",
                )}
              >
                Login
              </Link>
            )}

            {/* MOBILE MENU TOGGLE (HAMBURGER) */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className={cn(
                "mr-3 flex cursor-pointer rounded-md p-2 transition-colors xl:hidden",
                "bg-navbar-cta text-navbar-cta-foreground hover:bg-navbar-cta-hover",
              )}
              aria-expanded={mobileOpen}
              aria-label="Toggle Menu"
            >
              {mobileOpen ? (
                <X className="size-5" />
              ) : (
                <Menu className="size-5" />
              )}
            </button>
          </div>
        </section>
      </div>

      {/*_______________________ MOBILE DROP-DOWN MENU _______________________*/}
      {mobileOpen && (
        <div className="relative z-50 mt-2.5 flex w-10/12 justify-end xl:hidden">
          <div className="border-border bg-card text-card-foreground flex w-10/12 max-w-xs flex-col items-center space-y-1.5 rounded-2xl border p-4 shadow-xl sm:max-w-sm">
            {NAV_LINKS.map((link: NavLinkItem) => {
              const isActive: boolean = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "flex w-10/12 items-center justify-center rounded-lg px-4 py-2.5 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-primary/10 text-primary font-semibold"
                      : "text-foreground hover:bg-secondary hover:text-primary",
                  )}
                >
                  {link.name}
                </Link>
              );
            })}

            <hr className="border-border/50 my-2" />

            <div className="flex w-full items-center justify-between px-3 py-1">
              <span className="text-muted-foreground text-sm font-medium">
                Theme
              </span>
              <ThemeToggle />
            </div>

            {!isMounted || isSessionLoading ? (
              <div className="flex w-full items-center justify-center py-3">
                <Loader2 className="text-muted-foreground size-5 animate-spin" />
              </div>
            ) : isUserLoggedIn ? (
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  void handleSignOut();
                }}
                className="bg-destructive text-destructive-foreground hover:bg-destructive/90 mt-2 flex w-full cursor-pointer justify-center rounded-lg px-4 py-2.5 text-sm font-bold transition-colors"
              >
                Logout
              </button>
            ) : (
              <Link
                href="/auth/signup"
                onClick={() => setMobileOpen(false)}
                className="bg-primary text-primary-foreground hover:bg-primary/90 mt-2 flex w-full cursor-pointer justify-center rounded-lg px-4 py-2.5 text-sm font-bold transition-colors"
              >
                Login
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
