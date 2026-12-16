import Image from "next/image";
import { siteConfig } from "@/src/config/site";

function AboutSection() {
  return (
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
  );
}

function ProductsSection() {
  return (
    <section
      id="productos"
      className="relative w-full min-h-[580px] flex items-center px-6 py-16 md:px-12 lg:px-[10%] overflow-hidden bg-[#fff4df]"
    >
      {/* Product image */}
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

      {/* Section content */}
      <div className="relative z-10 w-full md:w-[55%] lg:w-[48%]">
        <div className="flex items-center gap-3 mb-6">
          <span className="w-10 h-[3px] bg-[#e5262b] rounded-full" />
          <p className="text-xs font-bold uppercase tracking-[3px] text-[#e5262b]">
            Nuestro catálogo
          </p>
        </div>

        <h2 className="mb-6 text-4xl md:text-5xl font-black leading-tight text-[#704010]">
          Productos <br /> Ray Color
        </h2>

        <p className="mb-8 text-lg md:text-xl text-[#555] leading-relaxed">
          Contamos con diferentes líneas de productos para responder
          a las necesidades de la industria y la impresión.
        </p>

        <a
          href={siteConfig.contact.whatsapp.url}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 font-bold text-[#e5262b] underline underline-offset-4 decoration-2 hover:text-[#ff9f2a] transition-colors"
        >
          Pregunta por nuestro catálogo
          <span>→</span>
        </a>
      </div>
    </section>
  );
}

function HumanFactorSection() {
  return (
    <section
      id="infraestructura"
      className="relative w-full min-h-[580px] flex items-center px-6 py-16 md:px-12 lg:px-[10%] overflow-hidden bg-[#ffb84d]"
    >
      {/* Team image */}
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

      {/* Section content */}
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
  );
}

function RawMaterialsSection() {
  return (
    <section
      id="materia-prima"
      className="relative w-full min-h-[580px] overflow-hidden
      bg-[#fff4df] px-6 py-16 md:px-12 lg:px-[10%]"
    >
      {/* Raw materials image */}
      <div className="absolute right-0 top-0 h-full w-full md:w-[75%]">
        <Image
          src="/images/material.webp"
          alt="Materias primas Ray Color"
          fill
          sizes="(max-width: 768px) 100vw, 75vw"
          className="object-cover object-right"
        />

        {/* Gradient overlay */}
        <div
          className="absolute inset-0 bg-gradient-to-r
          from-[#fff4df] via-[#fff4df]/10 to-transparent"
        />
      </div>

      {/* Section content */}
      <div className="relative z-10 flex min-h-[450px] items-center">
        <div
          className="w-full rounded-2xl bg-[#ffad33] p-8 shadow-xl
          md:w-[55%] lg:w-[48%] md:p-12"
        >
          <p
            className="mb-4 text-xs font-bold uppercase tracking-[3px]
            text-[#e5262b]"
          >
            Nuestra base
          </p>

          <h2
            className="mb-6 text-4xl font-extrabold leading-tight
            text-[#704010] md:text-5xl"
          >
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
  );
}

function QualitySection() {
  return (
    <section className="relative w-full min-h-[580px] flex items-center py-16 px-6 md:px-12 lg:px-[10%] overflow-hidden bg-[#ffb84d]">
      {/* Laboratory image */}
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

      {/* Section content */}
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
  );
}

function CallToActionSection() {
  return (
    <section className="closing-section">
      <p className="eyebrow">Ray Color</p>

      <h2>Nosotros ponemos la tinta, tú las ideas.</h2>

      <p>Cuéntanos sobre tu proyecto. Estamos listos para ayudarte.</p>

      <a
        href={siteConfig.contact.whatsapp.url}
        target="_blank"
        rel="noreferrer"
        className="primary-button"
      >
        Cotiza por WhatsApp
      </a>
    </section>
  );
}

function ContactSection() {
  const { contact } = siteConfig;

  return (
    <section id="contacto" className="contact-section">
      <div>
        <p className="eyebrow">Estamos para ayudarte</p>
        <h2>Hablemos de tu próximo proyecto.</h2>
      </div>

      <div className="contact-details">
        {contact.phones.map(({ label, href }) => (
          <a key={href} href={href}>
            {label}
          </a>
        ))}

        <a href={`mailto:${contact.email}`}>
          {contact.email}
        </a>

        <p>
          {contact.address.street},{" "}
          {contact.address.neighborhood},{" "}
          {contact.address.city},{" "}
          {contact.address.state}.
        </p>
      </div>
    </section>
  );
}

export default function HomeSections() {
  return (
    <>
      <AboutSection />
      <ProductsSection />
      <HumanFactorSection />
      <RawMaterialsSection />
      <QualitySection />
      <CallToActionSection />
      <ContactSection />
    </>
  );
}