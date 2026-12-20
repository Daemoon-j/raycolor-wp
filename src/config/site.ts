import type { NavigationItem } from "@/src/types/navigation";

export const siteConfig = {
  name: "Ray Color",
  url: "https://raycolor.com.mx",
  description:
    "Desarrollo y fabricación de tintas de alta calidad en México.",

  logo: {
    src: "/images/raycolor-principal-logo.webp",
    alt: "Ray Color",
  },

  contact: {
    email: "ventas@raycolor.com.mx",

    whatsapp: {
      number: "525543703082",
      url: "https://wa.me/525543703082",
    },

    phones: [
      {
        label: "55 4370 3082",
        href: "tel:5543703082",
      },
      {
        label: "55 5718 7077",
        href: "tel:5557187077",
      },
    ],

    address: {
      street: "Av. Vía Gustavo Baz 347-A",
      neighborhood: "Ex Hacienda del Cristo",
      city: "Naucalpan de Juárez",
      state: "Estado de México",
      country: "México",
    },
  },

  navigation: [
    {
      label: "Inicio",
      href: "/",
    },
    {
      label: "Productos",
      href: "/products/",
    },
    {
      label: "Dónde comprar",
      children: [
        {
          label: "Sucursales",
          href: "/branches/",
        },
        {
          label: "Distribuidores",
          href: "/distributors/",
        },
      ],
    },
    {
      label: "Contacto",
      href: "/#contacto",
    },
  ] as const satisfies readonly NavigationItem[],
} as const;