import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X } from "lucide-react";
import { NAV_LINKS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out py-4 px-6 md:px-12",
        isScrolled ? "bg-white/90 backdrop-blur-md shadow-sm py-3" : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link href="/">
          <a className="text-2xl font-serif font-bold tracking-widest text-primary-foreground hover:opacity-80 transition-opacity">
            VRUTI SONI
          </a>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          {NAV_LINKS.map((link) => (
            <Link key={link.name} href={link.href}>
              <a
                className={cn(
                  "text-sm uppercase tracking-widest font-medium hover:text-primary transition-colors relative group",
                  location === link.href ? "text-primary" : "text-foreground"
                )}
              >
                {link.name}
                <span className={cn(
                  "absolute -bottom-1 left-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full",
                  location === link.href ? "w-full" : "w-0"
                )} />
              </a>
            </Link>
          ))}
          <Link href="/contact">
            <a className="bg-primary text-white px-6 py-2 rounded-full text-sm font-medium tracking-wide hover:bg-primary/90 transition-all hover:shadow-lg transform hover:-translate-y-0.5">
              Book Now
            </a>
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-foreground"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-white border-b border-border shadow-xl md:hidden flex flex-col items-center py-8 space-y-6"
          >
            {NAV_LINKS.map((link) => (
              <Link key={link.name} href={link.href}>
                <a
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    "text-lg font-serif hover:text-primary transition-colors",
                    location === link.href ? "text-primary" : "text-foreground"
                  )}
                >
                  {link.name}
                </a>
              </Link>
            ))}
            <Link href="/contact">
              <a 
                onClick={() => setMobileMenuOpen(false)}
                className="bg-primary text-white px-8 py-3 rounded-full text-base font-medium tracking-wide shadow-md"
              >
                Book Now
              </a>
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
