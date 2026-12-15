import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ExternalLink, ChevronDown } from "lucide-react";
import AgroPathLogo from "./AgroPathLogo";
import Wordmark from "./Wordmark";
import ThemeToggle from "./ThemeToggle";
import LangToggle from "./LangToggle";
import { useLang, useText } from "@/lib/farmerI18n";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const primaryLinks: { label: string; href: string }[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "#about" },
  { label: "Trainings", href: "/trainings" },
  { label: "Crop Doctor", href: "/crop-doctor" },
  { label: "My Farm", href: "/farmer/dashboard" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

const credentialLinks: { label: string; href: string }[] = [
  { label: "Education", href: "#education" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Articles", href: "#articles" },
];

const BLOG_URL = "https://pathosolutions.lovable.app/";

const Navbar = () => {
  const text = useText();
  const { lang } = useLang();
  const [isOpen, setIsOpen] = useState(false);
  const [credentialsOpen, setCredentialsOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === "/";
  useEffect(() => { setIsOpen(false); setCredentialsOpen(false); }, [location.pathname, location.hash]);
  useEffect(() => {
    if (!isOpen) return;
    const escape = (event: KeyboardEvent) => { if (event.key === "Escape") setIsOpen(false); };
    window.addEventListener("keydown", escape);
    return () => window.removeEventListener("keydown", escape);
  }, [isOpen]);

  // On pages other than the homepage, hash links must include the home path
  // so they actually navigate back instead of only changing the hash.
  const resolveHref = (href: string) =>
    href.startsWith("#") && !isHome ? `/${href}` : href;

  const closeAll = () => {
    setIsOpen(false);
    setCredentialsOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-card/80 backdrop-blur-lg border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 xl:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" onClick={closeAll} className="flex items-center gap-2 min-h-11 shrink-0">
            <AgroPathLogo className="w-7 h-7" />
            <Wordmark className="font-heading font-bold text-xl" />
          </Link>

          {/* Desktop Nav */}
          <div className="hidden xl:flex items-center gap-3">
            {primaryLinks.map((link) => (
              <Link
                key={link.label}
                to={resolveHref(link.href)}
                className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
              >
                {text(link.label)}
              </Link>
            ))}

            <DropdownMenu dir={lang === "ar" ? "rtl" : "ltr"}>
              <DropdownMenuTrigger className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors flex items-center gap-1 outline-none">
                {text("Credentials")}
                <ChevronDown className="w-4 h-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="bg-card border-border">
                {credentialLinks.map((link) => (
                  <DropdownMenuItem key={link.label} asChild>
                    <Link to={resolveHref(link.href)} className="cursor-pointer">
                      {text(link.label)}
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <a
              href={BLOG_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors flex items-center gap-1"
            >
              {text("Blog")} <ExternalLink className="w-3 h-3" />
            </a>
            <LangToggle compact />
            <ThemeToggle />
          </div>

          {/* Mobile toggle */}
          <div className="flex items-center gap-1 xl:hidden">
            <LangToggle compact />
            <ThemeToggle />
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg text-foreground hover:bg-secondary transition-colors min-h-11 min-w-11"
              aria-label={text("Toggle menu")}
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            id="mobile-menu"
            className="xl:hidden bg-card border-b border-border max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain"
          >
            <div className="px-4 py-4 space-y-1">
              {primaryLinks.map((link) => (
                <Link
                  key={link.label}
                  to={resolveHref(link.href)}
                  onClick={closeAll}
                  className="flex items-center gap-2 px-4 py-3 rounded-lg text-base font-medium text-foreground hover:bg-secondary transition-colors min-h-[44px]"
                >
                  {text(link.label)}
                </Link>
              ))}

              <Button
                variant="ghost"
                onClick={() => setCredentialsOpen((v) => !v)}
                aria-expanded={credentialsOpen}
                className="w-full flex items-center justify-between px-4 py-3 rounded-lg text-base font-medium text-foreground hover:bg-secondary transition-colors min-h-[44px]"
              >
                {text("Credentials")}
                <ChevronDown
                  className={`w-5 h-5 transition-transform ${credentialsOpen ? "rotate-180" : ""}`}
                />
              </Button>
              <AnimatePresence>
                {credentialsOpen && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="ps-4 space-y-1">
                      {credentialLinks.map((link) => (
                        <Link
                          key={link.label}
                          to={resolveHref(link.href)}
                          onClick={closeAll}
                          className="flex items-center gap-2 px-4 py-3 rounded-lg text-base text-muted-foreground hover:bg-secondary hover:text-primary transition-colors min-h-[44px]"
                        >
                          {text(link.label)}
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <a
                href={BLOG_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeAll}
                className="flex items-center gap-2 px-4 py-3 rounded-lg text-base font-medium text-primary hover:bg-secondary transition-colors min-h-[44px]"
              >
                {text("Blog")} <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
