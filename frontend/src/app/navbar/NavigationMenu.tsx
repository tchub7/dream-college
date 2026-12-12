'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Menu, X, Loader2 } from 'lucide-react';
import React, { useEffect, useState } from 'react';

import { cn } from '@/lib/utils';

import Image from 'next/image';

import { Button } from '@/components/ui/button';
import { authClient } from '@/auth/AuthClient';
import ThemeToggle from '../provider/theme/ThemeToggle';

interface NavLinkItem {
  name: string;
  href: string;
}

const NAV_LINKS: readonly NavLinkItem[] = [
  { name: 'About', href: '/about' },
  { name: 'Courses', href: '/courses' },
  { name: 'Gallery', href: '/gallery' },
  { name: 'Notifications', href: '/notifications' },
  { name: 'Career', href: '/career' },
  { name: 'Contact', href: '/contact' },
  { name: 'Profile', href: '/profile' },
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
      console.error('Sign out error:', error);
    } finally {
      setIsSigningOut(false); // Loading stop
    }
  };

  return (
    <nav className="fixed top-10 left-1/2 flex items-center  flex-col justify-center  w-full -translate-x-1/2 z-50 mx-auto ">
      {children}
      {/*_______________________ NAVBAR MAIN CONTAINER _______________________*/}
      <div
        className={cn(
          'rounded-full w-10/12 min-w-90',
          'bg-navbar text-white',
          'shadow-md backdrop-blur-md',
          'transition-all',
        )}>
        <section
          className={cn(
            'relative mx-auto flex h-14 w-full items-center justify-between  md:px-8',
          )}>
          {/*_______________________ LOGO _______________________*/}
          <div className="relative z-30 flex h-full shrink-0 items-center p-0.5">
            <Link
              href="/"
              className="relative flex h-full items-center gap-0.5 rounded-sm px-2 ">
              {/* logo bg  with padding 0.5 */}
              <div className="relative flex h-full shrink-0 items-center justify-center overflow-hidden rounded-md ">
                <Image
                  src="/logo/dream-logo.png"
                  alt="Dream Educational Institution Logo"
                  width={80}
                  height={80}
                  priority
                  className=" object-contain size-18 md:p-0"
                />
              </div>
              {/* dream logo text has mb-1.5 and md-2 adjustment-issue  */}
              <div
                className={cn(
                  'inline-flex flex-col items-start select-none mb-1.5 sm:mb-2',
                )}>
                <div className="flex flex-col items-center justify-center    px-2">
                  <span className="text-2xl sm:text-3xl font-black  text-foreground whitespace-nowrap tracking-widest ">
                    DREAM
                  </span>
                  {/*  here tracking and leading improtant for adjustment 
                  ------------- adjustment-issue ------------
                  [0.50 difference tracking] 
                  [sm:tracking-[3.5px] ml-0.5]
                  [tracking-[2px] sm:tracking-[4.10px]] */}
                  <div className="flex flex-col justify-start gap-0.5 text-[8px] font-mono uppercase  leading-2 tracking-[1.5px] sm:tracking-[3.5px] ml-0.5 ">
                    <span className="inline-block w-fit  ">
                      DEFENCE ACADEMY
                    </span>
                    {/*  here tracking and leading improtant for adjustment  */}
                    <span className=" text-foreground/90 tracking-[2px] sm:tracking-[4.10px]">
                      JUNIOR COLLEGE
                    </span>
                  </div>
                </div>

                {/* <div className="my-1.5 h-px w-full bg-border" /> */}

                {/* <span className="px-1 text-[8px] sm:text-[9px] font-semibold uppercase tracking-[0.22em] text-muted-foreground leading-none">
                  IIT NDA NEET JEE
                </span> */}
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
                    'flex h-[80%] items-center px-1 text-sm font-medium transition-colors outline-none',
                    'hover:border-primary/20 hover:text-navbar-foreground border-transparent hover:border-x',
                    isActive
                      ? 'text-navbar-foreground font-semibold'
                      : 'text-nab',
                  )}>
                  {link.name}
                </Link>
              );
            })}
          </div>

          {/*_______________________ END ACTIONS (RIGHT) _______________________*/}
          <div className="relative z-30 flex shrink-0 items-center gap-4">
            {!isMounted || isSessionLoading ? (
              <div className="hidden h-9 w-18 items-center justify-center lg:flex">
                <Loader2 className="text-muted-foreground size-4 animate-spin" />
              </div>
            ) : isUserLoggedIn ? (
              <Button
                type="button"
                onClick={handleSignOut}
                disabled={isSigningOut} // Loading apudu button disable avvali
                className={cn(
                  'bg-destructive text-destructive-foreground hover:bg-destructive/90',
                  'hidden cursor-pointer rounded-lg px-4 py-2 text-sm font-semibold shadow-sm transition-all hover:shadow-md lg:flex',
                  // items-center and gap-2 add chesam so icon and text side-by-side ostayi
                  'items-center gap-2 disabled:cursor-not-allowed disabled:opacity-70',
                )}>
                {isSigningOut ? (
                  <>
                    <Loader2 className="size-4 animate-spin" />
                    Signing out...
                  </>
                ) : (
                  'Logout'
                )}
              </Button>
            ) : (
              <Link
                href="/auth/signup"
                className={cn(
                  'bg-card text-card-foreground',
                  'hover:bg-primary/90',
                  'hidden cursor-pointer items-center justify-center',
                  'rounded-lg px-4 py-2 text-sm font-semibold',
                  'shadow-sm transition-all hover:shadow-md xl:flex',
                )}>
                Login
              </Link>
            )}

            {/* DARK/LIGHT MODE */}

            {/* MOBILE MENU TOGGLE (HAMBURGER) */}
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="text-foreground hover:bg-secondary flex cursor-pointer rounded-md p-2 mr-4 transition-colors xl:hidden"
              aria-label="Toggle Menu">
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
        <div className="border-border bg-card relative z-50 mt-3 flex w-full flex-col overflow-hidden rounded-2xl border shadow-xl lg:hidden">
          <div className="flex flex-col space-y-2 p-4">
            {NAV_LINKS.map((link: NavLinkItem) => {
              const isActive: boolean = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    'block rounded-lg px-4 py-3 text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-primary/10 text-primary'
                      : 'text-foreground hover:bg-secondary hover:text-primary',
                  )}>
                  {link.name}
                </Link>
              );
            })}

            <hr className="border-border/50 my-2" />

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
                className="bg-destructive text-destructive-foreground hover:bg-destructive/90 mt-2 flex w-full cursor-pointer justify-center rounded-lg px-4 py-3 text-sm font-bold transition-colors">
                Logout
              </button>
            ) : (
              <Link
                href="/auth/signup"
                onClick={() => setMobileOpen(false)}
                className="bg-primary text-foreground hover:bg-primary/90 mt-2 flex w-full cursor-pointer justify-center rounded-lg px-4 py-3 text-sm font-bold transition-colors">
                Login
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
