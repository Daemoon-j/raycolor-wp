import Image from "next/image";
import Link from "next/link";
import MobileMenu from "@/src/components/layout/MobileMenu";
import { siteConfig } from "@/src/config/site";
import NavigationDropdown from "@/src/components/layout/NavigationDropdown";

export default function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-brand-brown/10 bg-brand-cream/95 shadow-sm backdrop-blur-md">
      <div className="mx-auto flex h-header max-w-standard items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">

        {/* Brand logo */}
        <Link
          href="/"
          aria-label={`${siteConfig.name} - Inicio`}
          className="shrink-0"
        >
          <Image
            src={siteConfig.logo.src}
            alt={siteConfig.logo.alt}
            width={190}
            height={68}
            preload
            className="h-auto w-32 sm:w-37.5 lg:w-48 xl:w-52"
          />
        </Link>

        {/* Desktop navigation */}
        <nav
          aria-label="Navegación principal"
          className="hidden items-center gap-6 lg:flex xl:gap-10 2xl:gap-12"
        >
          {siteConfig.navigation.map((item) =>
            "children" in item ? (
              <NavigationDropdown
                key={item.label}
                label={item.label}
                items={item.children}
              />
            ) : (
              <Link
                key={item.href}
                href={item.href}
                className="relative whitespace-nowrap font-heading text-navigation font-semibold tracking-wide text-nav-text transition-colors duration-200 after:absolute after:inset-x-0 after:-bottom-2 after:h-0.5 after:origin-left after:scale-x-0 after:bg-brand-red after:transition-transform after:duration-300 hover:text-brand-red hover:after:scale-x-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-red motion-reduce:after:transition-none"
              >
                {item.label}
              </Link>
            )
          )}
        </nav>

        {/* Desktop quote button */}
        <a
          href={siteConfig.contact.whatsapp.url}
          target="_blank"
          rel="noreferrer"
          className="hidden shrink-0 items-center justify-center whitespace-nowrap rounded-full bg-brand-red px-6 py-3 font-heading text-navigation font-bold text-white shadow-md transition-colors duration-200 hover:bg-brand-red-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-red lg:inline-flex"
        >
          Cotizar ahora
        </a>

        <MobileMenu />
      </div>
    </header>
  );
}