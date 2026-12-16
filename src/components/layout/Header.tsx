import Image from "next/image";
import Link from "next/link";
import MobileMenu from "./MobileMenu";

const whatsapp = "https://wa.me/525543703082";

const navigationLinks = [
  { label: "Nosotros", href: "/#nosotros" },
  { label: "Productos", href: "/#productos" },
  { label: "Infraestructura", href: "/#infraestructura" },
  { label: "Contacto", href: "/#contacto" },
];

export default function Header() {
  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-[#704010]/10 bg-[#fff4df]/95 shadow-sm backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3 md:px-10 lg:px-12">

        {/* Logo */}
        <Link href="/" aria-label="Ray Color - Inicio">
          <Image
            src="/images/raycolor-principal-logo.webp"
            alt="Ray Color"
            width={190}
            height={68}
            priority
            className="h-auto w-[145px] md:w-[175px]"
          />
        </Link>

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-9 md:flex">
          {navigationLinks.map(({ label, href }) => (
            <Link
              key={href}
              href={href}
              className="relative text-[15px] font-semibold tracking-wide text-[#3d3028]
              transition-colors duration-300 hover:text-[#e5262b]
              after:absolute after:-bottom-2 after:left-0 after:h-[2px]
              after:w-0 after:bg-[#e5262b] after:transition-all
              after:duration-300 hover:after:w-full"
            >
              {label}
            </Link>
          ))}
        </nav>

        {/* Desktop quote button */}
        <a
          href={whatsapp}
          target="_blank"
          rel="noreferrer"
          className="hidden rounded-full bg-[#e5262b] px-6 py-3 text-sm font-bold text-white shadow-md transition-all hover:-translate-y-0.5 hover:bg-[#c91e24] md:inline-flex"
        >
          Solicitar cotización
        </a>

        {/* Mobile navigation */}
        <MobileMenu />

      </div>
    </header>
  );
}