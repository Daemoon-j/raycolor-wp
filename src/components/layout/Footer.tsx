import Image from "next/image";
import { siteConfig } from "@/src/config/site";

export default function Footer() {
  return (
    <footer className="site-footer">
      <Image
        src={siteConfig.logo.src}
        alt={siteConfig.logo.alt}
        width={150}
        height={54}
      />

      <p>
        © 2026 {siteConfig.name}. Todos los derechos reservados.
      </p>
    </footer>
  );
}