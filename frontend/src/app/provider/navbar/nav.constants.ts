export interface NavLinkItem {
  name: string;
  href: string;
}

export const SCROLL_CONFIG = {
  /** Minimum px scroll delta before toggling visibility (frequency) */
  frequency: 40,
  /** Always show navbar when scrollY is within this px from top */
  topOffset: 120,
  /**
   * - false (default): scroll down hides navbar, scroll up shows navbar.
   * - true: scroll up hides navbar, scroll down shows navbar.
   */
  reverseDirection: false,
} as const;

export const NAV_LINKS: readonly NavLinkItem[] = [
  { name: "Home", href: "/" },
  { name: "Notifications", href: "/notifications" },
  { name: "About", href: "/about" },
  { name: "Gallery", href: "/gallery" },
  { name: "Career", href: "/career" },
  { name: "Profile", href: "/profile" },
];
