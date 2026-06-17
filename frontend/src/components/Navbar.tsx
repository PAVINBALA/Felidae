"use client";

import { useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Menu, X, User } from "lucide-react";
import Link from "next/link";
import { createClient } from "@backend/supabase/client";

export default function Navbar() {
  const { scrollY } = useScroll();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);

  useEffect(() => {
    const supabase = createClient();
    
    // Initial check
    supabase.auth.getUser().then(({ data: { user } }) => {
      setIsAuthenticated(!!user);
    });

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      setIsAuthenticated(!!session?.user);
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const backgroundColor = useTransform(scrollY, [0, 50], ["rgba(0, 0, 0, 0)", "rgba(0, 0, 0, 0.75)"]);
  const backdropFilter = useTransform(scrollY, [0, 50], ["blur(0px)", "blur(12px)"]);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Adopt", href: "/adopt" },
    { name: "Match Quiz", href: "/quiz" },
    { name: "Breeds", href: "/breeds" },
    { name: "Care Guide", href: "/care" },
    { name: "Happy Tails", href: "/success" },
  ];

  return (
    <>
      <motion.nav
        className="fixed top-0 left-0 w-full z-[100] border-b border-transparent"
        style={{ backgroundColor, backdropFilter }}
      >
        <div className="max-w-7xl mx-auto px-6 py-6 flex justify-between items-center border-b border-transparent">
          <Link href="/" className="font-cormorant text-2xl md:text-3xl tracking-[0.2em] text-white uppercase relative z-[110] overflow-hidden">
            FELIDAE
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8 font-space-mono">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-white text-[11px] uppercase tracking-[0.2em] hover:text-white/70 transition-opacity"
              >
                {link.name}
              </Link>
            ))}
            
            {isAuthenticated === null ? (
              <div className="w-4 h-4" /> // Placeholder while loading
            ) : isAuthenticated ? (
              <Link href="/profile" className="text-white hover:text-gold transition-colors ml-4">
                <User size={16} strokeWidth={1.5} />
              </Link>
            ) : (
              <Link href="/login" className="text-white hover:text-white/70 transition-colors ml-4 text-[11px] uppercase tracking-[0.2em]">
                Login
              </Link>
            )}

            <Link 
              href="/donate" 
              className="ml-4 px-6 py-2 border border-gold/50 text-gold text-[10px] uppercase tracking-[0.2em] hover:bg-gold hover:text-black transition-colors"
            >
              Donate
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden text-white z-[110] relative"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={28} strokeWidth={1} /> : <Menu size={28} strokeWidth={1} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Nav Overlay */}
      {mobileMenuOpen && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[105] bg-black/95 backdrop-blur-xl flex flex-col items-center justify-center space-y-10 md:hidden font-space-mono"
        >
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="text-white text-sm uppercase tracking-[0.3em] font-light hover:text-white/70 transition-opacity"
            >
              {link.name}
            </Link>
          ))}
          
          {isAuthenticated === null ? null : isAuthenticated ? (
            <Link
              href="/profile"
              onClick={() => setMobileMenuOpen(false)}
              className="text-gold flex items-center gap-2 text-sm uppercase tracking-[0.3em] font-light hover:text-white transition-colors mt-8"
            >
              <User size={18} strokeWidth={1.5} /> PROFILE
            </Link>
          ) : (
            <Link
              href="/login"
              onClick={() => setMobileMenuOpen(false)}
              className="text-white text-sm uppercase tracking-[0.3em] font-light hover:text-white/70 transition-opacity mt-8"
            >
              LOGIN
            </Link>
          )}

          <Link
            href="/donate"
            onClick={() => setMobileMenuOpen(false)}
            className="text-gold border border-gold/50 px-8 py-3 text-sm uppercase tracking-[0.3em] font-light hover:bg-gold hover:text-black transition-colors mt-8"
          >
            DONATE
          </Link>
        </motion.div>
      )}
    </>
  );
}
