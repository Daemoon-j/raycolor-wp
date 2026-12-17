import Image from "next/image";
import { siteConfig } from "@/src/config/site";

export default function HeroSection() {
  return (
    <section className="overflow-hidden bg-linear-to-r from-orange-500 via-rose-600 to-blue-700 border-b-8 sm:border-b-12 lg:border-b-16 border-brand-orange">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-6 py-12 sm:px-10 lg:min-h-112.5 lg:grid-cols-2 lg:gap-12 lg:px-12 lg:py-16">

        {/* Hero content */}
        <div className="min-w-0 text-center lg:text-left">

          <p className="mb-4 text-xs font-bold uppercase tracking-widest text-yellow-300">
            Desarrollo y fabricación de tintas en México
          </p>

          <h1 className="mb-6 text-3xl leading-tight font-black uppercase text-white sm:text-4xl lg:text-5xl">
            Tintas que dan{" "}
            <span className="text-yellow-300">vida</span> a tus ideas.
          </h1>

          <p className="mx-auto mb-8 max-w-lg text-sm leading-relaxed font-medium text-white sm:text-base lg:mx-0">
            Desarrollamos y producimos tintas de la más alta calidad,
            acompañando tus proyectos con experiencia, innovación y compromiso.
          </p>

          {/* Action buttons */}
          <div className="flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap lg:justify-start">

            <a
              href="#productos"
              className="inline-flex min-h-11 items-center justify-center rounded-md border-2 border-purple-950 bg-purple-950 px-6 py-3 text-sm font-extrabold text-white transition-colors duration-300 hover:border-purple-800 hover:bg-purple-800"
            >
              Ver productos
            </a>

            <a
              href={siteConfig.contact.whatsapp.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center justify-center rounded-md border-2 border-yellow-300 px-6 py-3 text-sm font-extrabold text-white transition-colors duration-300 hover:bg-yellow-300 hover:text-gray-900"
            >
              Cotizar ahora →
            </a>

          </div>
        </div>

        {/* Product image */}
        <div className="relative aspect-4/3 w-full min-w-0 sm:aspect-video lg:aspect-4/3">
          <Image
            src="/images/hero-product.webp"
            alt="Productos y tintas Ray Color"
            fill
            preload
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-contain"
          />
        </div>

      </div>
    </section>
  );
}