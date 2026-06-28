"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Coffee, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z" />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function TwitterIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Menu", href: "/menu" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-350 border-b ${
          scrolled
            ? "bg-background/90 backdrop-blur-md border-card-border/80 py-3.5 shadow-sm"
            : "bg-transparent border-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link
              href="/"
              className="flex items-center gap-2 group focus:outline-none"
            >
              <div className="h-10 w-10 bg-primary rounded-xl flex items-center justify-center text-background shadow-md shadow-primary/20 group-hover:scale-105 transition-transform duration-300">
                <Coffee className="h-5 w-5" />
              </div>
              <span className="font-serif text-2xl font-bold tracking-tight text-primary">
                The Bean <span className="text-accent-green">&</span> Leaf
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`relative text-base font-medium transition-colors py-1 px-0.5 focus:outline-none ${
                      isActive
                        ? "text-primary"
                        : "text-text-secondary hover:text-primary"
                    }`}
                  >
                    {link.name}
                    {isActive && (
                      <motion.div
                        layoutId="activeNavBorder"
                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent-green rounded-full"
                        transition={{ type: "spring", stiffness: 350, damping: 30 }}
                      />
                    )}
                  </Link>
                );
              })}
              <Link
                href="/menu"
                className="ml-4 px-5 py-2.5 bg-accent-green hover:bg-accent-green-dark text-background font-medium text-sm rounded-xl transition duration-300 shadow-sm hover:shadow-md focus:outline-none"
              >
                Order Online
              </Link>
            </nav>

            {/* Mobile Hamburger Trigger */}
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="md:hidden p-2 rounded-xl text-text-secondary hover:text-primary hover:bg-primary-soft/50 transition focus:outline-none"
              aria-label="Toggle menu"
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 md:hidden bg-background/40 backdrop-blur-md"
            onClick={() => setMobileMenuOpen(false)}
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="absolute right-0 top-0 h-full w-4/5 max-w-sm bg-card-bg shadow-2xl border-l border-card-border p-6 flex flex-col justify-between"
              onClick={(e) => e.stopPropagation()}
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-card-border">
                  <div className="flex items-center gap-2">
                    <div className="h-9 w-9 bg-primary rounded-lg flex items-center justify-center text-background">
                      <Coffee className="h-4.5 w-4.5" />
                    </div>
                    <span className="font-serif text-xl font-bold text-primary">
                      Bean & Leaf
                    </span>
                  </div>
                  <button
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-1.5 rounded-lg text-text-secondary hover:text-primary hover:bg-primary-soft/50 transition focus:outline-none"
                  >
                    <X className="h-6 w-6" />
                  </button>
                </div>

                <div className="flex flex-col gap-5 mt-8">
                  {navLinks.map((link) => {
                    const isActive = pathname === link.href;
                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`text-lg font-medium py-2 px-3 rounded-xl transition ${
                          isActive
                            ? "bg-primary-soft text-primary font-bold"
                            : "text-text-secondary hover:text-primary hover:bg-primary-soft/30"
                        }`}
                      >
                        {link.name}
                      </Link>
                    );
                  })}
                </div>
              </div>

              <div className="border-t border-card-border pt-6">
                <Link
                  href="/menu"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full block text-center py-3 bg-accent-green hover:bg-accent-green-dark text-background font-medium rounded-xl transition mb-6 shadow-sm focus:outline-none"
                >
                  Order Online
                </Link>
                <div className="flex items-center justify-center gap-6 text-text-secondary">
                  <a href="#" className="hover:text-primary transition-colors" aria-label="Facebook">
                    <FacebookIcon className="h-5 w-5" />
                  </a>
                  <a href="#" className="hover:text-primary transition-colors" aria-label="Instagram">
                    <InstagramIcon className="h-5 w-5" />
                  </a>
                  <a href="#" className="hover:text-primary transition-colors" aria-label="Twitter">
                    <TwitterIcon className="h-5 w-5" />
                  </a>
                </div>
                <div className="text-center text-xs text-text-secondary/70 mt-4">
                  &copy; {new Date().getFullYear()} The Bean & Leaf.
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
