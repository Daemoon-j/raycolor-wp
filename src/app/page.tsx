"use client";
import Image from "next/image";
import Link from "next/link";

import { useState, useEffect } from "react";
const human_factor_images = [
  "/images/human-factor/hf-1.jpg",
  "/images/human-factor/hf-2.jpg",
  "/images/human-factor/hf-3.jpg",
  "/images/human-factor/hf-4.jpg",
  "/images/human-factor/hf-5.jpg"
];

const whatsapp = "https://wa.me/525543703082";


export default function Home() {
  const [currentImage, setCurrentImage] = useState(0);

  // Cambio automático cada 4 segundos
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage(
        (prev) => (prev + 1) % human_factor_images.length
      );
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="pt-[90px]">
      {/* ENCABEZADO */}
      <header className="fixed left-0 top-0 z-50 w-full border-b border-[#704010]/10 bg-[#fff4df]/95 shadow-sm backdrop-blur-md">

        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3 md:px-10 lg:px-12">

          {/* LOGO */}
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

          {/* NAVEGACIÓN DESKTOP */}
          <nav className="hidden items-center gap-9 md:flex">
            <Link
              href="#nosotros"
              className="relative text-[15px] font-semibold tracking-wide text-[#3d3028]
              transition-colors duration-300 hover:text-[#e5262b]
              after:absolute after:-bottom-2 after:left-0 after:h-[2px]
              after:w-0 after:bg-[#e5262b] after:transition-all
              after:duration-300 hover:after:w-full"
            >
              Nosotros
            </Link>

            <Link
              href="#productos"
              className="relative text-[15px] font-semibold tracking-wide text-[#3d3028]
              transition-colors duration-300 hover:text-[#e5262b]
              after:absolute after:-bottom-2 after:left-0 after:h-[2px]
              after:w-0 after:bg-[#e5262b] after:transition-all
              after:duration-300 hover:after:w-full"
            >
              Productos
            </Link>

            <Link
              href="#infraestructura"
              className="relative text-[15px] font-semibold tracking-wide text-[#3d3028]
              transition-colors duration-300 hover:text-[#e5262b]
              after:absolute after:-bottom-2 after:left-0 after:h-[2px]
              after:w-0 after:bg-[#e5262b] after:transition-all
              after:duration-300 hover:after:w-full"
            >
              Infraestructura
            </Link>

            <Link
              href="#contacto"
              className="relative text-[15px] font-semibold tracking-wide text-[#3d3028]
              transition-colors duration-300 hover:text-[#e5262b]
              after:absolute after:-bottom-2 after:left-0 after:h-[2px]
              after:w-0 after:bg-[#e5262b] after:transition-all
              after:duration-300 hover:after:w-full"
            >
              Contacto
            </Link>
          </nav>

          {/* BOTÓN DESKTOP */}
          <a
            href={whatsapp}
            target="_blank"
            rel="noreferrer"
            className="hidden rounded-full bg-[#e5262b] px-6 py-3 text-sm font-bold text-white shadow-md transition-all hover:-translate-y-0.5 hover:bg-[#c91e24] md:inline-flex"
          >
            Solicitar cotización
          </a>

          {/* CONTROLES MÓVILES */}
          <div className="flex items-center gap-3 md:hidden">

            <a
              href={whatsapp}
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-[#e5262b] px-4 py-2 text-xs font-bold text-white"
            >
              Cotizar
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={menuOpen}
              className="text-2xl font-bold text-[#704010]"
            >
              {menuOpen ? "✕" : "☰"}
            </button>
          </div>

        </div>

        {/* MENÚ MÓVIL */}
        {menuOpen && (
          <nav className="flex flex-col gap-5 border-t border-[#704010]/10 bg-[#fff4df] px-6 py-6 md:hidden">

            {[
              ["Nosotros", "#nosotros"],
              ["Productos", "#productos"],
              ["Infraestructura", "#infraestructura"],
              ["Contacto", "#contacto"],
            ].map(([label, href]) => (
              <Link
                key={href}
                href={href}
                onClick={() => setMenuOpen(false)}
                className="text-sm font-semibold text-[#704010] transition-colors hover:text-[#e5262b]"
              >
                {label}
              </Link>
            ))}

          </nav>
        )}

      </header>


      
{/* BANNER PRINCIPAL */}
<section className="isolate flex h-[450px] w-[100vw] items-center overflow-hidden bg-gradient-to-r from-orange-500 via-rose-600 to-blue-700">

  {/* Imagen de fondo de productos */}
  <div className="absolute inset-y-0 right-[-17%] bottom-[-20] -z-10 w-[100%] object-right-bottom">
    <Image
      src="/images/hero-product.webp"
      alt="Productos y tintas Ray Color"
      fill
      className="object-contain object-right scale-70"
    />
  </div>

  {/* Degradado para integrar la imagen */}
  <div className="absolute inset-0 -z-0 bg-gradient-to-r from-orange-500/20 via-rose-600/10 to-transparent pointer-events-none" />

  {/* Contenido */}
  <div className="flex-col justify-between items-center justify-center relative z-10 w-full h-full px-0 py-20 md:w-[50%] md:pl-[7%] md:pr-10">

    <p className="mb-3 text-xs font-bold uppercase tracking-[2px] text-yellow-300">
      Desarrollo y fabricación de tintas en México
    </p>

    <h1 className="mb-4 max-w-xl text-3xl font-black uppercase leading-[1.05] text-white md:text-4xl lg:text-5xl">
      Tintas que dan{" "}
      <span className="text-yellow-300">vida</span> a tus ideas.
    </h1>

    <p className="mb-6 max-w-md text-[12px] font-medium leading-relaxed text-white">
      Desarrollamos y producimos tintas de la más alta calidad,
      acompañando tus proyectos con experiencia, innovación y compromiso.
    </p>

    <div className="flex flex-wrap items-center gap-3">

      <a
        href="#productos"
        className="rounded-md border-2 border-purple-950 bg-purple-950 px-6 py-3 text-xs font-extrabold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-purple-800"
      >
        Ver productos
      </a>

      <a
        href={whatsapp}
        target="_blank"
        rel="noreferrer"
        className="rounded-md border-2 border-yellow-300 px-6 py-3 text-xs font-extrabold text-white transition-all duration-300 hover:bg-yellow-300 hover:text-gray-900"
      >
        Cotizar ahora →
      </a>

    </div>
  </div>
</section>


      {/* PRESENTACIÓN */}
      <section
        id="nosotros"
        className="relative w-full bg-[#ffb84d] px-6 py-20 md:px-12 lg:px-[10%] z-[-5]"
      >
        <div className="max-w-5xl">
          <div className="flex items-center gap-3 mb-6">
            <span className="w-10 h-[3px] bg-[#e5262b] rounded-full" />
            <p className="text-xs font-bold uppercase tracking-[3px] text-[#e5262b]">
              Conoce Ray Color
            </p>
          </div>

          <h2 className="mb-6 text-3xl md:text-xl lg:text-4xl font-black leading-tight text-[#704010]">
            La tinta que da vida
            <br className="hidden md:block" /> a tus ideas.
          </h2>

          <p className="max-w-2xl text-lg md:text-xl leading-relaxed text-[#4d4d4d]">
            Somos especialistas en el desarrollo y producción de tintas.
            Trabajamos para ofrecer soluciones de calidad que respondan a las
            necesidades de nuestros clientes y sus proyectos.
          </p>
        </div>
      </section>

      {/* PRODUCTOS */}
      <section
        id="productos"
        className="relative w-full min-h-[580px] flex items-center px-6 py-16 md:px-12 lg:px-[10%] overflow-hidden bg-[#fff4df]"
      >
        {/* Imagen */}
        <div className="absolute right-0 top-0 h-full w-[65%] z-0">
          <Image
            src="/images/products-example.webp"
            alt="Productos y actividades de Ray Color"
            fill
            sizes="(max-width: 768px) 100vw, 65vw"
            className="object-contain object-right"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-[#fff4df] via-[#fff4df]/30 to-transparent" />
        </div>

        {/* Contenido */}
        <div className="relative z-10 w-full md:w-[55%] lg:w-[48%]">
          <div className="flex items-center gap-3 mb-6">
            <span className="w-10 h-[3px] bg-[#e5262b] rounded-full" />
            <p className="text-xs font-bold uppercase tracking-[3px] text-[#e5262b]">
              Nuestro catálogo
            </p>
          </div>

          <h2 className="mb-6 text-4xl md:text-5xl font-black leading-tight text-[#704010]">
            Productos <br></br> Ray Color
          </h2>

          <p className="mb-8 text-lg md:text-xl text-[#555] leading-relaxed">
            Contamos con diferentes líneas de productos para responder
            a las necesidades de la industria y la impresión.
          </p>

          <a
            href={whatsapp}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 font-bold text-[#e5262b] underline underline-offset-4 decoration-2 hover:text-[#ff9f2a] transition-colors"
          >
            Pregunta por nuestro catálogo
            <span>→</span>
          </a>
        </div>
      </section>

      {/* FACTOR HUMANO */}
      <section className="relative w-full min-h-[580px] flex items-center px-6 py-16 md:px-12 lg:px-[10%] overflow-hidden bg-[#ffb84d]">

        {/* Imagen */}
        <div className="absolute left-0 top-0 h-full w-[75%] z-0">
          <Image
            src="/images/human-factor/hf-principal.webp"
            alt="Equipo de trabajo Ray Color"
            fill
            sizes="(max-width: 768px) 100vw, 75vw"
            className="object-cover object-left"
          />

          <div className="absolute inset-0 bg-gradient-to-l from-[#ffb84d] via-[#ffb84d]/30 to-transparent" />
        </div>

        {/* Contenido */}
        <div className="relative z-10 ml-auto w-full md:w-[55%] lg:w-[48%] bg-[#fff4df] py-12 px-8 md:px-12 lg:px-14 rounded-2xl shadow-xl">

          <div className="flex items-center gap-3 mb-6">
            <span className="w-10 h-[3px] bg-[#e5262b] rounded-full" />
            <p className="text-xs font-bold uppercase tracking-[3px] text-[#e5262b]">
              Capacidad de producción
            </p>
          </div>

          <h2 className="mb-6 text-3xl md:text-4xl font-black leading-tight text-[#704010]">
            Infraestructura y factor humano.
          </h2>

          <p className="text-lg md:text-xl text-[#555] leading-relaxed">
            Contamos con espacios, maquinaria y tecnología para garantizar
            la producción de nuestros productos, así como personal calificado
            y comprometido.
          </p>

          <div className="mt-8 w-16 h-1 bg-[#ff9f2a] rounded-full" />
        </div>
      </section>

      {/* MATERIA PRIMA */}
      <section
        id="materia-prima"
        className="relative w-full min-h-[580px] overflow-hidden
        bg-[#fff4df] px-6 py-16 md:px-12 lg:px-[10%]"
      >
        {/* IMAGEN */}
        <div className="absolute right-0 top-0 h-full w-full md:w-[75%]">
          <Image
            src="/images/material.webp"
            alt="Materias primas Ray Color"
            fill
            sizes="(max-width: 768px) 100vw, 75vw"
            className="object-cover object-right"
          />

          {/* DEGRADADO */}
          <div className="absolute inset-0 bg-gradient-to-r
            from-[#fff4df] via-[#fff4df]/10 to-transparent
          " />
        </div>

        {/* CONTENIDO */}
        <div className="relative z-10 flex min-h-[450px] items-center">
          <div className="w-full rounded-2xl bg-[#ffad33] p-8 shadow-xl
            md:w-[55%] lg:w-[48%] md:p-12">

            <p className="mb-4 text-xs font-bold uppercase tracking-[3px]
              text-[#e5262b]">
              Nuestra base
            </p>

            <h2 className="mb-6 text-4xl font-extrabold leading-tight
              text-[#704010] md:text-5xl">
              Materias primas de calidad
            </h2>

            <p className="text-base leading-8 text-[#4d4d4d]">
              Seleccionamos cuidadosamente nuestras materias primas para
              garantizar productos confiables, resistentes y con excelentes
              resultados.
            </p>
          </div>
        </div>
      </section>

      {/* CALIDAD */}
      <section className="relative w-full min-h-[580px] flex items-center py-16 px-6 md:px-12 lg:px-[10%] overflow-hidden bg-[#ffb84d]">

        {/* Imagen */}
        <div className="absolute left-0 top-0 h-full w-[75%] z-0">
          <Image
            src="/images/rc-laboratory.webp"
            alt="Control de calidad Ray Color"
            fill
            sizes="(max-width: 768px) 100vw, 75vw"
            className="object-cover object-left"
          />

          <div className="absolute inset-0 bg-gradient-to-l from-[#ffb84d] via-[#ffb84d]/30 to-transparent" />
        </div>

        {/* Contenido */}
        <div className="relative z-10 ml-auto w-full md:w-[55%] lg:w-[48%] bg-[#fff4df] py-12 px-8 md:px-12 lg:px-14 rounded-2xl shadow-xl">

          <div className="flex items-center gap-3 mb-6">
            <span className="w-10 h-[3px] bg-[#e5262b] rounded-full" />
            <p className="text-xs font-bold uppercase tracking-[3px] text-[#e5262b]">
              Excelencia en cada proceso
            </p>
          </div>

          <h2 className="mb-6 text-3xl md:text-4xl font-black leading-tight text-[#704010]">
            Calidad que se comprueba.
          </h2>

          <p className="text-lg md:text-xl text-[#555] leading-relaxed">
            Nuestro laboratorio supervisa constantemente los procesos
            y productos para mantener nuestros estándares de calidad.
          </p>

          <div className="mt-8 w-16 h-1 bg-[#ff9f2a] rounded-full" />
        </div>
      </section>

      {/* LLAMADO A COTIZAR */}
      <section className="closing-section">
        <p className="eyebrow">Ray Color</p>
        <h2>Nosotros ponemos la tinta, tú las ideas.</h2>
        <p>Cuéntanos sobre tu proyecto. Estamos listos para ayudarte.</p>
        <a href={whatsapp} target="_blank" rel="noreferrer" className="primary-button">
          Cotiza por WhatsApp
        </a>
      </section>

      {/* CONTACTO */}
      <section id="contacto" className="contact-section">
        <div>
          <p className="eyebrow">Estamos para ayudarte</p>
          <h2>Hablemos de tu próximo proyecto.</h2>
        </div>

        <div className="contact-details">
          <a href="tel:5543703082">55 4370 3082</a>
          <a href="tel:5557187077">55 5718 7077</a>
          <a href="mailto:ventas@raycolor.com.mx">ventas@raycolor.com.mx</a>
          <p>
            Av. Vía Gustavo Baz 347-A, Ex Hacienda del Cristo,
            Naucalpan de Juárez, Estado de México.
          </p>
        </div>
      </section>

      {/* PIE DE PÁGINA */}
      <footer className="site-footer">
        <Image
          src="/images/raycolor-principal-logo.webp"
          alt="Ray Color"
          width={150}
          height={54}
        />
        <p>© 2026 Ray Color. Todos los derechos reservados.</p>
      </footer>
    </main>
  );
}