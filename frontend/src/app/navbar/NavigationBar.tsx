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
  { name: "Home", href: "/" },
  { name: "Notifications", href: "/notifications" },
  { name: "About", href: "/about" },
  { name: "Gallery", href: "/gallery" },
  { name: "Career", href: "/career" },
  { name: "Contact", href: "/contact" },
  { name: "Profile", href: "/profile" },
];

function NavigationBar({ children }: { children?: React.ReactNode }) {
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
      <div className="absolute top-0 right-5 hidden items-center justify-center gap-2 xl:flex">
        <span className={cn("text-xs font-light")}>Theme</span> <ThemeToggle />
      </div>

      <div
        className={cn(
          "relative flex h-20 w-11/12 min-w-80 flex-col items-center justify-end overflow-hidden rounded-2xl bg-linear-to-r from-sky-800 via-blue-700 to-blue-800 md:h-22 xl:w-9/12",
        )}
      >
        {/* Top Center Tab (LOGO AND TITLE) */}

        <div
          className={cn(
            "grid w-full grid-cols-[1fr_1fr_1fr] items-center justify-center",
          )}
        >
          <section className={cn("flex items-center justify-between")}>
            <div className="relative z-20 hidden h-full flex-1 items-center justify-center gap-2 xl:flex">
              {NAV_LINKS.slice(3).map((link: NavLinkItem) => {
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
          </section>
          <section className={cn("flex items-center justify-center")}>
            <div
              className={cn(
                "relative z-20 flex h-12 w-42 max-w-7xl items-center justify-center rounded-t-4xl bg-blue-950 text-white sm:w-60 md:w-75",
              )}
            >
              {/**
               * _______________________ covcave nav _______________________
               * >> left top popped cruve has  two shadows left top and right top  
               */}
              {/* Left Inverted Concave Curve */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 -left-5 size-5 bg-[radial-gradient(circle_at_0_0,transparent_20px,var(--color-blue-950)_21px)]"
              />
              {/* Right Inverted Concave Curve */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-5 bottom-0 size-5 bg-[radial-gradient(circle_at_100%_0,transparent_20px,var(--color-blue-950)_21px)]"
              />
              {/* logo and title */}
              <Link href={"/"}>
                <div className="flex items-center gap-1">
                  <Image
                    src="/college-logo/dream-logo.png"
                    alt="Dream Educational Institution Logo"
                    width={80}
                    height={80}
                    priority
                    className="mt-1 size-10 rounded-xl bg-red-50 object-contain sm:size-10"
                  />
                  {/* DREAM title */}
                  <div
                    className={cn(
                      "mt-1 flex gap-1 text-2xl font-black tracking-wider sm:text-4xl",
                    )}
                  >
                    DREAM <span className={cn("hidden")}>COLLEGE</span>
                  </div>
                </div>
              </Link>
            </div>
          </section>
          <section
            className={cn(
              "flex items-center justify-end gap-5 xl:justify-evenly",
            )}
          >
            <div className="relative z-20 hidden h-full w-full items-center justify-center gap-3 xl:flex">
              {NAV_LINKS.slice(0, 3).map((link: NavLinkItem) => {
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

            {/*  login */}
            <div className="relative z-30 flex shrink-0 items-center">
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
            </div>
            {/* mobile hamburger */}
            <div className={cn("")}>
              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                className={cn(
                  "mr-5 flex cursor-pointer rounded-md p-2 transition-colors xl:hidden",
                  "text-cta-foreground bg-cta hover:bg-cta-hover hover:text-cta-hover-foreground md:left-40",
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

        {/* Bottom Full Bar (hello2) */}
        <span
          className={cn(
            "relative z-10 flex w-full min-w-100 items-center justify-center gap-2 rounded-full bg-linear-30 text-[10px] font-semibold text-white uppercase sm:gap-6 sm:text-xs sm:tracking-widest md:text-sm",
            "from-sky-950 via-blue-950 to-sky-950 p-1 py-1.5",
          )}
        >
          <span>JUNIOR COLLEGE</span>•<span>DEFENCE ACADAMY</span>•
          <span>JEE | NEET | IIT</span>
        </span>
      </div>

      {mobileOpen && (
        <div className="absolute top-full right-5 z-50 mt-3 flex w-10/12 justify-end sm:right-8 lg:right-12 xl:hidden">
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

export default NavigationBar;
