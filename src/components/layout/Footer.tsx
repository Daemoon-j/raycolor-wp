import Image from "next/image";
import { siteConfig } from "@/src/config/site";

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-background">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-6 py-9 text-center sm:flex-row sm:text-left md:px-10 lg:px-12">
        <Image
          src={siteConfig.logo.src}
          alt={siteConfig.logo.alt}
          width={150}
          height={54}
          className="h-auto w-37.5"
        />

        <p className="text-sm text-muted">
          © {new Date().getFullYear()} {siteConfig.name}.
          Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}