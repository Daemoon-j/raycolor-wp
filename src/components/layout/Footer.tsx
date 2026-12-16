import Image from "next/image";

export default function Footer() {
  return (
    <footer className="site-footer">
      <Image
        src="/images/raycolor-principal-logo.webp"
        alt="Ray Color"
        width={150}
        height={54}
      />

      <p>© 2026 Ray Color. Todos los derechos reservados.</p>
    </footer>
  );
}