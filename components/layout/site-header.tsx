import Link from "next/link";
import { navigation } from "@/lib/site-data";

export function SiteHeader() {
  return (
    <header className="site-header">
      <Link href="/" className="brand-mark" aria-label="Homepage">
        <span className="brand-mark__dot" />
      </Link>

      <nav className="site-nav" aria-label="Primary">
        {navigation.map((item) => (
          <a key={item.href} href={item.href}>
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
