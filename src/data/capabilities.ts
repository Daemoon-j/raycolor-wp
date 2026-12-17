export interface Capability {
  id: string;
  image: string;
  imageAlt: string;
  label: string;
  title: string;
  description: string;
}

export const capabilities: Capability[] = [
  {
    id: "infrastructure",
    image: "/images/human-factor/hf-principal.webp",
    imageAlt: "Equipo de trabajo Ray Color",
    label: "Capacidad de producción",
    title: "Infraestructura y factor humano.",
    description:
      "Contamos con espacios, maquinaria y tecnología para garantizar la producción de nuestros productos, así como personal calificado y comprometido.",
  },
  {
    id: "raw-materials",
    image: "/images/material.webp",
    imageAlt: "Materias primas Ray Color",
    label: "Nuestra base",
    title: "Materias primas de calidad",
    description:
      "Seleccionamos cuidadosamente nuestras materias primas para garantizar productos confiables, resistentes y con excelentes resultados.",
  },
  {
    id: "quality-control",
    image: "/images/rc-laboratory.webp",
    imageAlt: "Laboratorio de control de calidad Ray Color",
    label: "Excelencia en cada proceso",
    title: "Calidad que se comprueba.",
    description:
      "Nuestro laboratorio supervisa constantemente los procesos y productos para mantener nuestros estándares de calidad.",
  },
];