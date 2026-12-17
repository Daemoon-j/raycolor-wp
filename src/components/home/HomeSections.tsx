import Image from "next/image";
import { siteConfig } from "@/src/config/site";
import CapabilitiesCarousel from "@/src/components/home/CapabilitiesCarousel";

function ProductsSection() {
  return (
    <section
      id="productos"
      className="relative isolate scroll-mt-header overflow-hidden bg-brand-cream"
    >
      {/* Product background image */}
      <div className="pointer-events-none absolute inset-y-0 right-0 -z-10 w-full lg:w-1/2">
        <Image
          src="/images/products-example.webp"
          alt=""
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-contain object-right"
        />

        {/* Mobile gradient overlay */}
        <div className="absolute inset-0 bg-linear-to-r from-brand-cream via-brand-cream/90 to-brand-cream/40 lg:hidden" />
      </div>

      {/* Section content */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center px-6 py-16 sm:px-10 lg:min-h-145 lg:grid-cols-2 lg:px-12 lg:py-24">

        <div className="min-w-0">

          {/* Section label */}
          <div className="mb-6 flex items-center gap-3">
            <span
              aria-hidden="true"
              className="h-0.75 w-10 shrink-0 rounded-full bg-brand-red"
            />

            <p className="text-xs font-bold uppercase tracking-widest text-brand-red">
              Nuestro catálogo
            </p>
          </div>

          {/* Section heading */}
          <h2 className="mb-6 text-3xl leading-tight font-black text-brand-brown sm:text-4xl lg:text-5xl">
            Productos Ray Color
          </h2>

          {/* Section description */}
          <p className="mb-8 max-w-xl text-base leading-relaxed text-secondary-text sm:text-lg lg:text-xl">
            Contamos con diferentes líneas de productos para responder
            a las necesidades de la industria y la impresión.
          </p>

          {/* Catalog link */}
          <a
            href={siteConfig.contact.whatsapp.url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-sm font-bold text-brand-red underline decoration-2 underline-offset-4 transition-colors duration-200 hover:text-brand-red-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-red"
          >
            Pregunta por nuestro catálogo
            <span aria-hidden="true">→</span>
          </a>

        </div>
      </div>
    </section>
  );
}

function CallToActionSection() {
  return (
    <section className="bg-brand-dark px-6 py-16 text-center text-white md:px-10 md:py-24">
      <div className="mx-auto max-w-4xl">

        {/* Section label */}
        <p className="mb-4 text-xs font-extrabold uppercase tracking-widest text-brand-red">
          {siteConfig.name}
        </p>

        {/* Section heading */}
        <h2 className="mb-5 text-[clamp(2rem,4vw,3rem)] leading-tight font-extrabold">
          Nosotros ponemos la tinta, tú las ideas.
        </h2>

        {/* Section description */}
        <p className="mx-auto mb-8 max-w-xl text-base leading-relaxed text-gray-300 md:text-lg">
          Cuéntanos sobre tu proyecto. Estamos listos para ayudarte.
        </p>

        {/* Quote button */}
        <a
          href={siteConfig.contact.whatsapp.url}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center justify-center rounded-lg bg-brand-red px-6 py-4 font-bold text-white transition duration-200 hover:bg-brand-red-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white motion-safe:hover:-translate-y-1 motion-safe:active:scale-95 motion-reduce:transition-none"
        >
          Cotiza por WhatsApp
        </a>

      </div>
    </section>
  );
}

function ContactSection() {
  const { contact } = siteConfig;

  return (
    <section
      id="contacto"
      className="scroll-mt-header bg-background px-6 py-16 md:px-10 md:py-24 lg:px-12"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 md:grid-cols-2 md:items-center lg:gap-16">

        {/* Section heading */}
        <div>
          <p className="mb-4 text-xs font-extrabold uppercase tracking-widest text-brand-red">
            Estamos para ayudarte
          </p>

          <h2 className="max-w-xl text-[clamp(2rem,4vw,3rem)] leading-tight font-extrabold text-brand-brown">
            Hablemos de tu próximo proyecto.
          </h2>
        </div>

        {/* Contact information */}
        <address className="flex flex-col items-start gap-4 leading-relaxed not-italic">

          {contact.phones.map(({ label, href }) => (
            <a
              key={href}
              href={href}
              className="font-bold text-foreground transition-colors duration-200 hover:text-brand-red focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-red"
            >
              {label}
            </a>
          ))}

          <a
            href={`mailto:${contact.email}`}
            className="max-w-full wrap-break-word font-bold text-foreground transition-colors duration-200 hover:text-brand-red focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-red"
          >
            {contact.email}
          </a>

          <p className="max-w-md text-muted">
            {contact.address.street},{" "}
            {contact.address.neighborhood},{" "}
            {contact.address.city},{" "}
            {contact.address.state},{" "}
            {contact.address.country}.
          </p>

        </address>
      </div>
    </section>
  );
}

export default function HomeSections() {
  return (
    <>
      <ProductsSection />
      <CapabilitiesCarousel />
      <CallToActionSection />
      <ContactSection />
    </>
  );
}