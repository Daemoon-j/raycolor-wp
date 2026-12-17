
"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { KeyboardEvent, UIEvent } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { capabilities } from "@/src/data/capabilities";

export default function CapabilitiesCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);

  const totalSlides = capabilities.length;

  function goToSlide(index: number) {
    const nextIndex = (index + totalSlides) % totalSlides;
    const carousel = carouselRef.current;

    if (!carousel) return;

    const slide = carousel.children[nextIndex] as HTMLElement;

    carousel.scrollTo({
      left: slide.offsetLeft - carousel.offsetLeft,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  }

  function handleScroll(event: UIEvent<HTMLDivElement>) {
    const carousel = event.currentTarget;

    const index = Math.round(
      carousel.scrollLeft / carousel.clientWidth
    );

    setActiveIndex(
      Math.max(0, Math.min(index, totalSlides - 1))
    );
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      goToSlide(activeIndex - 1);
    }

    if (event.key === "ArrowRight") {
      event.preventDefault();
      goToSlide(activeIndex + 1);
    }

    if (event.key === "Home") {
      event.preventDefault();
      goToSlide(0);
    }

    if (event.key === "End") {
      event.preventDefault();
      goToSlide(totalSlides - 1);
    }
  }

  return (
    <section
      id="infraestructura"
      aria-label="Capacidades de Ray Color"
      aria-roledescription="carrusel"
      className="scroll-mt-header bg-brand-cream"
    >

    {/* Section heading */}
    <div className="flex items-center justify-center gap-3 bg-brand-orange px-6 py-5">
    <span
        aria-hidden="true"
        className="h-0.75 w-10 shrink-0 rounded-full bg-brand-red"
    />

    <h2 className="text-xs font-bold uppercase tracking-widest text-brand-red">
        Conoce Ray Color
    </h2>

    <span
        aria-hidden="true"
        className="h-0.75 w-10 shrink-0 rounded-full bg-brand-red"
    />
    </div>

      {/* Carousel viewport */}
      <div
        ref={carouselRef}
        tabIndex={0}
        onScroll={handleScroll}
        onKeyDown={handleKeyDown}
        aria-label="Diapositivas de capacidades"
        className="relative flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand-red"
      >
        {capabilities.map((capability, index) => (
          <div
            key={capability.id}
            role="group"
            aria-roledescription="diapositiva"
            aria-label={`${index + 1} de ${totalSlides}: ${capability.title}`}
            className="relative isolate flex w-full shrink-0 snap-start snap-always items-end overflow-hidden bg-brand-brown lg:items-center"
          >
            {/* Background image */}
            <Image
              src={capability.image}
              alt={capability.imageAlt}
              fill
              sizes="100vw"
              className="-z-20 object-cover object-center"
            />

            {/* Responsive gradient */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-t from-brand-brown/95 via-brand-brown/75 to-transparent lg:bg-linear-to-r lg:from-brand-brown/95 lg:via-brand-brown/70 lg:to-transparent"
            />

            {/* Slide content */}
            <div className="mx-auto flex min-h-100 w-full max-w-7xl items-end px-6 pt-28 pb-10 sm:px-10 lg:min-h-100 lg:items-center lg:px-12 lg:py-12">
              <div className="max-w-xl">

                {/* Section label */}
                <div className="mb-4 flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="h-0.75 w-10 shrink-0 rounded-full bg-brand-orange"
                  />

                  <p className="text-xs font-bold uppercase tracking-widest text-brand-orange">
                    {capability.label}
                  </p>
                </div>

                {/* Slide heading */}
                <h2 className="mb-4 text-3xl leading-tight font-black text-white sm:text-4xl lg:text-5xl">
                  {capability.title}
                </h2>

                {/* Slide description */}
                <p className="max-w-lg text-base leading-relaxed text-white sm:text-lg">
                  {capability.description}
                </p>

              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Carousel controls */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-3 sm:px-10 lg:px-12">

        {/* Previous slide */}
        <button
          type="button"
          onClick={() => goToSlide(activeIndex - 1)}
          aria-label="Diapositiva anterior"
          className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-brand-brown text-white transition-colors hover:bg-brand-red focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-red"
        >
          <ChevronLeft aria-hidden="true" className="size-6" />
        </button>

        {/* Slide indicators */}
        <div
          role="group"
          aria-label="Seleccionar diapositiva"
          className="flex items-center gap-1"
        >
          {capabilities.map((capability, index) => (
            <button
              key={capability.id}
              type="button"
              onClick={() => goToSlide(index)}
              aria-label={`Mostrar ${capability.title}`}
              aria-current={activeIndex === index ? "true" : undefined}
              className="flex size-11 cursor-pointer items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-red"
            >
              <span
                aria-hidden="true"
                className={`h-2.5 rounded-full transition-all duration-300 motion-reduce:transition-none ${
                  activeIndex === index
                    ? "w-7 bg-brand-red"
                    : "w-2.5 bg-brand-brown/30"
                }`}
              />
            </button>
          ))}
        </div>

        {/* Next slide */}
        <button
          type="button"
          onClick={() => goToSlide(activeIndex + 1)}
          aria-label="Diapositiva siguiente"
          className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-brand-brown text-white transition-colors hover:bg-brand-red focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-red"
        >
          <ChevronRight aria-hidden="true" className="size-6" />
        </button>
      </div>

      {/* Accessible slide announcement */}
      <p aria-live="polite" aria-atomic="true" className="sr-only">
        Diapositiva {activeIndex + 1} de {totalSlides}:{" "}
        {capabilities[activeIndex].title}
      </p>
    </section>
  );
}
