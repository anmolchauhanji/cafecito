import { SiInstagram, SiTiktok, SiX } from "react-icons/si";

const SOCIAL_LINKS = [
  {
    icon: SiInstagram,
    href: "https://instagram.com",
    label: "Instagram",
    ocid: "footer.instagram_link",
  },
  {
    icon: SiX,
    href: "https://x.com",
    label: "X (Twitter)",
    ocid: "footer.twitter_link",
  },
  {
    icon: SiTiktok,
    href: "https://tiktok.com",
    label: "TikTok",
    ocid: "footer.tiktok_link",
  },
];

const FOOTER_LINKS = [
  { label: "Menu", href: "#menu" },
  { label: "Gallery", href: "#gallery" },
  { label: "About", href: "#about" },
  { label: "Visit Us", href: "#location" },
];

export function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";
  const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`;

  const handleNavClick = (href: string) => {
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-card border-t border-border" data-ocid="footer">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
          {/* Brand column */}
          <div className="flex flex-col gap-4">
            <span className="font-display text-3xl font-bold text-primary tracking-tight">
              Cafecito
            </span>
            <p className="font-body text-sm text-muted-foreground leading-relaxed max-w-[240px]">
              Where coffee meets vibes. Your cozy corner for good brews and
              better moments.
            </p>
            {/* Social icons */}
            <div className="flex items-center gap-3 mt-1">
              {SOCIAL_LINKS.map(({ icon: Icon, href, label, ocid }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-smooth"
                  data-ocid={ocid}
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div className="flex flex-col gap-4">
            <h3 className="font-display font-semibold text-foreground text-sm uppercase tracking-widest">
              Explore
            </h3>
            <ul className="flex flex-col gap-2">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.href);
                    }}
                    className="font-body text-sm text-muted-foreground hover:text-primary transition-smooth"
                    data-ocid={`footer.${link.label.toLowerCase().replace(" ", "_")}_link`}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours + hashtag */}
          <div className="flex flex-col gap-4">
            <h3 className="font-display font-semibold text-foreground text-sm uppercase tracking-widest">
              Opening Hours
            </h3>
            <div className="font-body text-sm text-muted-foreground flex flex-col gap-1">
              <span>Mon – Fri: 8:00 AM – 10:00 PM</span>
              <span>Sat – Sun: 9:00 AM – 11:00 PM</span>
            </div>
            <div className="mt-2">
              <span className="inline-block font-body text-xs font-medium text-accent bg-accent/10 px-3 py-1.5 rounded-full tracking-wide">
                #CafecitoVibes
              </span>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted-foreground font-body">
          <span>© {year} Cafecito. All rights reserved.</span>
          <span>
            Built with love using{" "}
            <a
              href={caffeineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline transition-smooth"
              data-ocid="footer.caffeine_link"
            >
              caffeine.ai
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
