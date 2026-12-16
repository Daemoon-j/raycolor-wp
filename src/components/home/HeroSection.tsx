import Image from "next/image";
import { siteConfig } from "@/src/config/site";

export default function HeroSection() {
  return (
    <section className="isolate flex h-[450px] w-[100vw] items-center overflow-hidden bg-gradient-to-r from-orange-500 via-rose-600 to-blue-700">

      {/* Product background image */}
      <div className="absolute inset-y-0 right-[-17%] bottom-[-20] -z-10 w-[100%] object-right-bottom">
        <Image
          src="/images/hero-product.webp"
          alt="Productos y tintas Ray Color"
          fill
          className="object-contain object-right scale-70"
        />
      </div>

      {/* Gradient overlay */}
      <div className="absolute inset-0 -z-0 bg-gradient-to-r from-orange-500/20 via-rose-600/10 to-transparent pointer-events-none" />

      {/* Hero content */}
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

        {/* Action buttons */}
        <div className="flex flex-wrap items-center gap-3">

          <a
            href="#productos"
            className="rounded-md border-2 border-purple-950 bg-purple-950 px-6 py-3 text-xs font-extrabold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-purple-800"
          >
            Ver productos
          </a>

          <a
            href={siteConfig.contact.whatsapp.url}
            target="_blank"
            rel="noreferrer"
            className="rounded-md border-2 border-yellow-300 px-6 py-3 text-xs font-extrabold text-white transition-all duration-300 hover:bg-yellow-300 hover:text-gray-900"
          >
            Cotizar ahora →
          </a>

        </div>
      </div>
    </section>
  );
}