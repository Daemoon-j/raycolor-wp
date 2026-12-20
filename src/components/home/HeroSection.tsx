import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/src/config/site";

export default function HeroSection() {
  return (
    <section className="overflow-hidden border-b-8 border-brand-orange bg-linear-to-r from-orange-500 via-rose-600 to-blue-700 sm:border-b-12 lg:border-b-16">
      <div className="mx-auto grid max-w-400 grid-cols-1 items-center gap-8 px-6 py-12 sm:px-10 lg:min-h-[calc(100svh-var(--spacing-header)-4rem)] lg:grid-cols-2 lg:gap-10 lg:px-16 lg:py-16 xl:px-20">

        {/* Hero content */}
        <div className="min-w-0 text-center lg:text-left">

          <p className="mb-5 text-xs font-bold uppercase tracking-widest text-yellow-300 sm:text-sm">
            Desarrollo y fabricación de tintas en México
          </p>

          <h1 className="mb-8 text-3xl leading-[1.1] font-black uppercase text-white sm:text-4xl lg:text-5xl xl:text-6xl 2xl:text-7xl">
            Tintas que dan{" "}
            <span className="text-yellow-300">vida</span> a tus ideas.
          </h1>

          <p className="mx-auto mb-10 max-w-xl text-base leading-relaxed font-medium text-white lg:mx-0 lg:text-lg xl:text-xl">
            Desarrollamos y producimos tintas de la más alta calidad,
            acompañando tus proyectos con experiencia, innovación y compromiso.
          </p>

          {/* Action buttons */}
          <div className="flex flex-col justify-center gap-4 sm:flex-row sm:flex-wrap lg:justify-start">

            <Link
              href="/products/"
              className="inline-flex min-h-12 items-center justify-center rounded-md border-2 border-purple-950 bg-purple-950 px-8 py-4 text-sm font-extrabold text-white transition-colors duration-300 hover:border-purple-800 hover:bg-purple-800 lg:text-base"
            >
              Ver productos
            </Link>

            <a
              href={siteConfig.contact.whatsapp.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-12 items-center justify-center rounded-md border-2 border-yellow-300 px-8 py-4 text-sm font-extrabold text-white transition-colors duration-300 hover:bg-yellow-300 hover:text-gray-900 lg:text-base"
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
            sizes="(min-width: 1600px) 720px, (min-width: 1024px) 50vw, 100vw"
            className="object-contain lg:scale-110"
          />
        </div>

      </div>
    </section>
  );
}