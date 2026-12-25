import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
  FaXTwitter,
} from "react-icons/fa6";
const socialLinks = [
  {
    name: "Twitter / X",
    href: "#",
    icon: FaXTwitter,
  },
  {
    name: "Facebook",
    href: "#",
    icon: FaFacebookF,
  },
  {
    name: "LinkedIn",
    href: "#",
    icon: FaLinkedinIn,
  },
  {
    name: "Instagram",
    href: "#",
    icon: FaInstagram,
  },
  {
    name: "YouTube",
    href: "#",
    icon: FaYoutube,
  },
];

const navigationLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Career Booklet", href: "/career" },
  { label: "Admissions", href: "/admissions" },
  { label: "Results", href: "/results" },
  { label: "Contact Us", href: "/contact" },
];

const courses = [
  { label: "National Defence Academy", href: "/courses/nda" },
  { label: "Indian Air Force", href: "/courses/air-force" },
  { label: "Indian Coast Guard", href: "/courses/coast-guard" },
  { label: "Indian Army", href: "/courses/army" },
  { label: "MNS Coaching", href: "/courses/mns" },
  { label: "SSB Coaching", href: "/courses/ssb" },
];

export default function Footer() {
  async function getCopyrightYear() {
    "use cache";
    return new Date().getFullYear();
  }
  const COPYRIGHT_YEAR = getCopyrightYear();

  return (
    <footer className="relative overflow-hidden border-t-4 border-[#8B252B] bg-[#080808] text-white">
      <div className="mx-auto max-w-7xl px-6 pt-16 pb-8 lg:px-10">
        {/* Main Footer */}
        <div className="grid grid-cols-2 gap-x-8 gap-y-12 md:grid-cols-3 lg:grid-cols-[1.1fr_1.2fr_1.2fr_1fr] lg:gap-12">
          {/* Brand Section */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="inline-flex items-center">
              <span className="text-2xl font-extrabold tracking-tight">
                DREAM
                <span className="text-yellow-500"> ACADEMY</span>
                <span className="text-[#8B252B]">.</span>
              </span>
            </Link>

            <p className="mt-5 max-w-xs text-sm leading-7 text-zinc-400">
              Building tomorrow&apos;s leaders through discipline, dedication
              and excellence. Your journey towards a career in the Armed Forces
              starts here.
            </p>

            <p className="mt-7 text-sm font-semibold text-zinc-300">
              Follow us
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-4">
              {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                  <Link
                    key={social.name}
                    href={social.href}
                    aria-label={social.name}
                    className="text-zinc-500 transition-colors duration-200 hover:text-yellow-500"
                  >
                    <Icon size={19} strokeWidth={1.8} />
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-6 text-sm font-bold text-white">Contact</h3>

            <div className="space-y-6">
              <div className="flex gap-3">
                <Phone size={19} className="mt-1 shrink-0 text-yellow-500" />

                <div>
                  <p className="mb-2 text-xs font-semibold text-white">
                    Call Anytime
                  </p>

                  <div className="space-y-1 text-sm text-zinc-400">
                    <p>+91 6888561111</p>
                    <p>+91 7803868666</p>
                    <p>+91 7803996666</p>
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                <Mail size={19} className="mt-1 shrink-0 text-yellow-500" />

                <div>
                  <p className="mb-2 text-xs font-semibold text-white">
                    Send Email
                  </p>

                  <Link
                    href="mailto:dreamacademy111@gmail.com"
                    className="text-sm break-all text-zinc-400 transition-colors hover:text-white"
                  >
                    dreamacademy111@gmail.com
                  </Link>
                </div>
              </div>

              <div className="flex gap-3">
                <MapPin size={19} className="mt-1 shrink-0 text-yellow-500" />

                <div>
                  <p className="mb-2 text-xs font-semibold text-white">
                    Visit Office
                  </p>

                  <p className="max-w-52 text-sm leading-6 text-zinc-400">
                    Rekurthi, Vavilalapally and Nagunur, Karimnagar, Telangana,
                    505480.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-6 text-sm font-bold text-white">Quick Links</h3>

            <ul className="space-y-3">
              {navigationLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-zinc-400 transition-all duration-200 hover:pl-1 hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Courses */}
          <div>
            <h3 className="mb-6 text-sm font-bold text-white">Our Courses</h3>

            <ul className="space-y-3">
              {courses.map((course) => (
                <li key={course.label}>
                  <Link
                    href={course.href}
                    className="text-sm text-zinc-400 transition-all duration-200 hover:pl-1 hover:text-white"
                  >
                    {course.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Academy Description */}
        <div className="mt-14 border-t border-white/10 pt-8">
          <h3 className="mb-4 text-sm font-bold text-white">
            About Dream Defence Academy
          </h3>

          <p className="max-w-4xl text-sm leading-7 text-zinc-400">
            The academic team at Dream Defence Academy is led by experienced
            faculty members dedicated to preparing aspirants for careers in the
            Indian Armed Forces. We focus on academic excellence, discipline,
            physical fitness and overall personality development.
          </p>
        </div>

        {/* Copyright */}
        <div className="mt-12 flex flex-col justify-between gap-5 border-t border-white/10 pt-7 text-xs text-zinc-500 sm:flex-row sm:items-center">
          <p suppressHydrationWarning>
            © {COPYRIGHT_YEAR} Dream Defence Academy. All rights reserved.
          </p>

          <div className="flex flex-wrap gap-5">
            <Link
              href="/privacy-policy"
              className="transition-colors hover:text-white"
            >
              Privacy Policy
            </Link>

            <Link href="/terms" className="transition-colors hover:text-white">
              Terms & Conditions
            </Link>

            <Link
              href="/contact"
              className="transition-colors hover:text-white"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
