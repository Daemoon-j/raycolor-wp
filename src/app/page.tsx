
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-gray-900">

      {/* Header */}
      <header className="flex items-center justify-between px-8 py-6 border-b">
        <Link href="/" className="text-2xl font-bold">
          EMPRESA
        </Link>

        <nav className="hidden md:flex gap-8 text-sm">
          <Link href="#nosotros">Nosotros</Link>
          <Link href="#servicios">Servicios</Link>
          <Link href="#contacto">Contacto</Link>
        </nav>
      </header>

      {/* Hero */}
      <section className="min-h-[70vh] flex flex-col justify-center px-8 md:px-20">
        <p className="text-sm uppercase tracking-widest text-gray-500 mb-6">
          Bienvenidos a nuestra empresa
        </p>

        <h1 className="text-5xl md:text-7xl font-bold max-w-4xl leading-tight">
          Construimos soluciones para el futuro.
        </h1>

        <p className="mt-8 text-lg text-gray-600 max-w-xl">
          Ayudamos a nuestros clientes a alcanzar sus objetivos
          mediante soluciones profesionales e innovadoras.
        </p>

        <Link
          href="#contacto"
          className="mt-10 bg-black text-white px-8 py-4 w-fit hover:bg-gray-700 transition"
        >
          Contactar
        </Link>
      </section>

      {/* Nosotros */}
      <section id="nosotros" className="px-8 md:px-20 py-24 bg-gray-50">
        <h2 className="text-3xl font-bold mb-6">
          Sobre nosotros
        </h2>
        <p className="max-w-2xl text-gray-600 leading-relaxed">
          Somos una empresa comprometida con ofrecer
          soluciones de calidad y construir relaciones
          duraderas con nuestros clientes.
        </p>
      </section>

      {/* Servicios */}
      <section id="servicios" className="px-8 md:px-20 py-24">
        <h2 className="text-3xl font-bold mb-12">
          Nuestros servicios
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {["Servicio 1", "Servicio 2", "Servicio 3"].map(
            (service) => (
              <article key={service} className="border p-8">
                <h3 className="text-xl font-semibold">
                  {service}
                </h3>
                <p className="mt-4 text-gray-600">
                  Descripción de nuestro servicio.
                </p>
              </article>
            )
          )}
        </div>
      </section>

      {/* Contacto */}
      <section
        id="contacto"
        className="px-8 md:px-20 py-24 bg-gray-900 text-white"
      >
        <h2 className="text-3xl font-bold">
          ¿Hablamos?
        </h2>
        <p className="mt-4 text-gray-300">
          Estamos disponibles para ayudarte.
        </p>
      </section>

      <footer className="p-8 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} Empresa. Todos los derechos reservados.
      </footer>

    </main>
  );
}
