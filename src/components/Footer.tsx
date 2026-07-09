import { Link } from "react-router-dom";

const navLinks = [
  { label: "Work", to: "/work" },
  { label: "Services", to: "/#services" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

const socialLinks = [
  { label: "Instagram", href: "#" }, // placeholder — add real profile URL
  { label: "Facebook", href: "#" }, // placeholder — add real page URL
];

export default function Footer() {
  return (
    <footer className="border-t border-line bg-ink">
      <div className="mx-auto max-w-6xl px-5 py-14 md:px-8">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div>
            <Link
              to="/"
              className="font-display text-lg font-bold tracking-tight text-cream transition-colors hover:text-accent"
            >
              SKWEBGROWTH<span className="text-accent">.</span>
            </Link>
            <p className="mt-3 max-w-xs text-sm text-muted">
              Websites that turn local searches into bookings, calls and
              revenue.
            </p>
          </div>

          <nav className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                to={link.to}
                className="text-sm text-muted transition-colors hover:text-cream"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex flex-col gap-3">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                className="text-sm text-muted transition-colors hover:text-cream"
              >
                {social.label}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-line pt-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>Based in Clyde North, VIC — serving Melbourne's outer south-east.</p>
          <p>© {new Date().getFullYear()} SKWEBGROWTH</p>
        </div>
      </div>
    </footer>
  );
}
