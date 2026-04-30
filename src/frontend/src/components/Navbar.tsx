import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Menu", href: "#menu" },
  { label: "Gallery", href: "#gallery" },
  { label: "Visit Us", href: "#location" },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-smooth ${
        scrolled
          ? "bg-card/95 backdrop-blur-md shadow-warm border-b border-border"
          : "bg-transparent"
      }`}
      data-ocid="navbar"
    >
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Brand */}
        <button
          type="button"
          onClick={() => handleNavClick("#hero")}
          className="font-display text-2xl font-bold text-primary tracking-tight transition-smooth hover:opacity-80"
          data-ocid="navbar.brand_link"
        >
          Cafecito
        </button>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className="font-body text-sm font-medium text-foreground/70 hover:text-primary transition-smooth relative after:absolute after:bottom-[-3px] after:left-0 after:w-0 after:h-[1.5px] after:bg-primary after:transition-all after:duration-300 hover:after:w-full"
                data-ocid={`navbar.${link.label.toLowerCase().replace(" ", "_")}_link`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <Button
          className="hidden md:flex bg-primary text-primary-foreground hover:bg-accent transition-smooth font-body font-medium text-sm px-5 rounded-full"
          onClick={() => handleNavClick("#location")}
          data-ocid="navbar.visit_button"
        >
          Visit Us Today
        </Button>

        {/* Mobile hamburger */}
        <button
          type="button"
          className="md:hidden p-2 rounded-lg text-foreground/70 hover:text-primary transition-smooth"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          data-ocid="navbar.hamburger_toggle"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile drawer */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          menuOpen ? "max-h-80 opacity-100" : "max-h-0 opacity-0"
        } bg-card/98 backdrop-blur-md border-b border-border`}
        data-ocid="navbar.mobile_menu"
      >
        <ul className="flex flex-col px-6 py-4 gap-1">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className="block py-3 font-body text-base font-medium text-foreground/80 hover:text-primary transition-smooth border-b border-border/50 last:border-0"
                data-ocid={`navbar.mobile_${link.label.toLowerCase().replace(" ", "_")}_link`}
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="pt-3">
            <Button
              className="w-full bg-primary text-primary-foreground hover:bg-accent rounded-full font-medium"
              onClick={() => handleNavClick("#location")}
              data-ocid="navbar.mobile_visit_button"
            >
              Visit Us Today
            </Button>
          </li>
        </ul>
      </div>
    </header>
  );
}
