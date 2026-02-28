export interface Apartment {
  id: number;
  name: string;
  tagline: string;
  description: string;
  capacity: number;
  bedrooms: number;
  bathrooms: number;
  airbnbUrl: string;
  images: string[];
  amenities: string[];
}

export const apartments: Apartment[] = [
  {
    id: 1,
    name: "Departamento 1",
    tagline: "Confort y montaña en perfecta armonía",
    description:
      "Un espacio acogedor con todo el confort que necesitás para descansar tras largas jornadas de trekking. Cocina equipada, calefacción y la calidez de un hogar en plena Patagonia.",
    capacity: 3,
    bedrooms: 1,
    bathrooms: 1,
    airbnbUrl: "https://es.airbnb.com/rooms/1620448641348107623",
    images: [
      "/apart 1/WhatsApp Image 2026-02-28 at 1.56.03 PM.jpeg",
      "/apart 1/WhatsApp Image 2026-02-28 at 1.56.03 PM (1).jpeg",
      "/apart 1/WhatsApp Image 2026-02-28 at 1.56.03 PM (2).jpeg",
      "/apart 1/WhatsApp Image 2026-02-28 at 1.56.04 PM.jpeg",
      "/apart 1/WhatsApp Image 2026-02-28 at 1.56.04 PM (1).jpeg",
      "/apart 1/WhatsApp Image 2026-02-28 at 1.56.04 PM (2).jpeg",
      "/apart 1/WhatsApp Image 2026-02-28 at 1.56.04 PM (3).jpeg",
      "/apart 1/WhatsApp Image 2026-02-28 at 1.56.05 PM.jpeg",
      "/apart 1/WhatsApp Image 2026-02-28 at 1.56.05 PM (1).jpeg",
      "/apart 1/WhatsApp Image 2026-02-28 at 1.56.05 PM (2).jpeg",
      "/apart 1/WhatsApp Image 2026-02-28 at 1.56.06 PM.jpeg",
      "/apart 1/WhatsApp Image 2026-02-28 at 1.56.06 PM (1).jpeg",
      "/apart 1/WhatsApp Image 2026-02-28 at 1.56.06 PM (2).jpeg",
      "/apart 1/WhatsApp Image 2026-02-28 at 1.56.06 PM (3).jpeg",
      "/apart 1/WhatsApp Image 2026-02-28 at 1.56.07 PM.jpeg",
    ],
    amenities: ["WiFi", "Cocina equipada", "Calefacción", "Ropa de cama", "Baño privado", "TV"],
  },
  {
    id: 2,
    name: "Departamento 2",
    tagline: "Tu base perfecta para explorar el Chaltén",
    description:
      "Espacioso y luminoso, con todo lo necesario para una estadía cómoda. A pasos de los principales senderos del Parque Nacional Los Glaciares y del centro del pueblo.",
    capacity: 4,
    bedrooms: 2,
    bathrooms: 1,
    airbnbUrl: "https://es.airbnb.com/rooms/1620446752525226202",
    images: [
      "/apart2/WhatsApp Image 2026-02-28 at 1.56.31 PM.jpeg",
      "/apart2/WhatsApp Image 2026-02-28 at 1.56.32 PM.jpeg",
      "/apart2/WhatsApp Image 2026-02-28 at 1.56.32 PM (1).jpeg",
      "/apart2/WhatsApp Image 2026-02-28 at 1.56.32 PM (2).jpeg",
      "/apart2/WhatsApp Image 2026-02-28 at 1.56.32 PM (3).jpeg",
      "/apart2/WhatsApp Image 2026-02-28 at 1.56.33 PM.jpeg",
      "/apart2/WhatsApp Image 2026-02-28 at 1.56.33 PM (1).jpeg",
      "/apart2/WhatsApp Image 2026-02-28 at 1.56.33 PM (2).jpeg",
      "/apart2/WhatsApp Image 2026-02-28 at 1.56.34 PM.jpeg",
      "/apart2/WhatsApp Image 2026-02-28 at 1.56.34 PM (1).jpeg",
      "/apart2/WhatsApp Image 2026-02-28 at 2.22.12 PM.jpeg",
      "/apart2/WhatsApp Image 2026-02-28 at 3.22.12 PM.jpeg",
    ],
    amenities: ["WiFi", "Cocina equipada", "Calefacción", "Ropa de cama", "Baño privado", "Lavarropas"],
  },
  {
    id: 3,
    name: "Departamento 3",
    tagline: "Descanso real en plena naturaleza",
    description:
      "Diseñado para que te sientas como en casa. Cocina completa, espacios amplios y el silencio de la Patagonia. Ideal para grupos o familias que buscan vivir la experiencia del pueblo del trekking.",
    capacity: 4,
    bedrooms: 2,
    bathrooms: 1,
    airbnbUrl: "https://es.airbnb.com/rooms/1620435714304669675",
    images: [
      "/apart3/WhatsApp Image 2026-02-28 at 1.57.46 PM.jpeg",
      "/apart3/WhatsApp Image 2026-02-28 at 1.57.47 PM.jpeg",
      "/apart3/WhatsApp Image 2026-02-28 at 1.57.47 PM (3).jpeg",
      "/apart3/WhatsApp Image 2026-02-28 at 1.57.48 PM.jpeg",
      "/apart3/WhatsApp Image 2026-02-28 at 1.57.48 PM (1).jpeg",
      "/apart3/WhatsApp Image 2026-02-28 at 1.57.48 PM (2).jpeg",
      "/apart3/WhatsApp Image 2026-02-28 at 1.57.48 PM (3).jpeg",
      "/apart3/WhatsApp Image 2026-02-28 at 1.57.49 PM.jpeg",
      "/apart3/WhatsApp Image 2026-02-28 at 1.57.49 PM (1).jpeg",
      "/apart3/WhatsApp Image 2026-02-28 at 1.57.49 PM (2).jpeg",
      "/apart3/WhatsApp Image 2026-02-28 at 1.57.49 PM (3).jpeg",
      "/apart3/WhatsApp Image 2026-02-28 at 1.57.50 PM.jpeg",
      "/apart3/WhatsApp Image 2026-02-28 at 1.57.50 PM (1).jpeg",
      "/apart3/WhatsApp Image 2026-02-28 at 1.57.50 PM (2).jpeg",
      "/apart3/WhatsApp Image 2026-02-28 at 1.57.51 PM.jpeg",
      "/apart3/WhatsApp Image 2026-02-28 at 2.19.42 PM.jpeg",
      "/apart3/WhatsApp Image 2026-02-28 at 2.19.49 PM.jpeg",
    ],
    amenities: ["WiFi", "Cocina equipada", "Calefacción", "Ropa de cama", "Baño privado", "Estacionamiento"],
  },
  {
    id: 4,
    name: "Departamento 4",
    tagline: "El refugio más completo del nido",
    description:
      "Nuestro departamento más amplio y equipado. Con mayor capacidad y dos baños, es perfecto para grupos que quieren disfrutar al máximo la experiencia patagónica sin renunciar a ningún confort.",
    capacity: 5,
    bedrooms: 2,
    bathrooms: 2,
    airbnbUrl: "https://es.airbnb.com/rooms/1620450850086910055",
    images: [
      "/apart4/WhatsApp Image 2026-02-28 at 1.55.31 PM.jpeg",
      "/apart4/WhatsApp Image 2026-02-28 at 1.55.31 PM (1).jpeg",
      "/apart4/WhatsApp Image 2026-02-28 at 1.55.32 PM.jpeg",
      "/apart4/WhatsApp Image 2026-02-28 at 1.55.32 PM (1).jpeg",
      "/apart4/WhatsApp Image 2026-02-28 at 1.55.32 PM (2).jpeg",
      "/apart4/WhatsApp Image 2026-02-28 at 1.55.33 PM.jpeg",
      "/apart4/WhatsApp Image 2026-02-28 at 1.55.33 PM (1).jpeg",
      "/apart4/WhatsApp Image 2026-02-28 at 1.55.33 PM (2).jpeg",
      "/apart4/WhatsApp Image 2026-02-28 at 1.55.33 PM (3).jpeg",
      "/apart4/WhatsApp Image 2026-02-28 at 1.55.34 PM.jpeg",
      "/apart4/WhatsApp Image 2026-02-28 at 1.55.34 PM (1).jpeg",
      "/apart4/WhatsApp Image 2026-02-28 at 1.55.34 PM (2).jpeg",
      "/apart4/WhatsApp Image 2026-02-28 at 1.55.34 PM (3).jpeg",
      "/apart4/WhatsApp Image 2026-02-28 at 1.55.35 PM.jpeg",
      "/apart4/WhatsApp Image 2026-02-28 at 1.55.35 PM (1).jpeg",
      "/apart4/WhatsApp Image 2026-02-28 at 1.55.35 PM (2).jpeg",
      "/apart4/WhatsApp Image 2026-02-28 at 1.55.35 PM (3).jpeg",
      "/apart4/WhatsApp Image 2026-02-28 at 1.55.36 PM.jpeg",
      "/apart4/WhatsApp Image 2026-02-28 at 1.55.36 PM (1).jpeg",
      "/apart4/WhatsApp Image 2026-02-28 at 1.55.36 PM (2).jpeg",
      "/apart4/WhatsApp Image 2026-02-28 at 1.55.36 PM (3).jpeg",
      "/apart4/WhatsApp Image 2026-02-28 at 1.55.37 PM.jpeg",
      "/apart4/WhatsApp Image 2026-02-28 at 1.55.37 PM (1).jpeg",
      "/apart4/WhatsApp Image 2026-02-28 at 1.55.37 PM (2).jpeg",
    ],
    amenities: [
      "WiFi",
      "Cocina equipada",
      "Calefacción",
      "Ropa de cama",
      "2 Baños",
      "Estacionamiento",
      "Lavarropas",
    ],
  },
];

export const heroImages = [
  "/WhatsApp Image 2026-02-28 at 2.01.00 PM.jpeg",
  "/WhatsApp Image 2026-02-28 at 2.01.01 PM.jpeg",
  "/WhatsApp Image 2026-02-28 at 2.01.01 PM (1).jpeg",
  "/WhatsApp Image 2026-02-28 at 2.01.01 PM (2).jpeg",
  "/WhatsApp Image 2026-02-28 at 2.01.01 PM (3).jpeg",
];

export const galleryImages = [
  "/apart 1/WhatsApp Image 2026-02-28 at 1.56.03 PM.jpeg",
  "/apart 1/WhatsApp Image 2026-02-28 at 1.56.04 PM.jpeg",
  "/apart 1/WhatsApp Image 2026-02-28 at 1.56.05 PM.jpeg",
  "/apart 1/WhatsApp Image 2026-02-28 at 1.56.06 PM.jpeg",
  "/apart2/WhatsApp Image 2026-02-28 at 1.56.31 PM.jpeg",
  "/apart2/WhatsApp Image 2026-02-28 at 1.56.32 PM.jpeg",
  "/apart2/WhatsApp Image 2026-02-28 at 1.56.33 PM.jpeg",
  "/apart2/WhatsApp Image 2026-02-28 at 1.56.34 PM.jpeg",
  "/apart3/WhatsApp Image 2026-02-28 at 1.57.46 PM.jpeg",
  "/apart3/WhatsApp Image 2026-02-28 at 1.57.48 PM.jpeg",
  "/apart3/WhatsApp Image 2026-02-28 at 1.57.50 PM.jpeg",
  "/apart3/WhatsApp Image 2026-02-28 at 2.19.42 PM.jpeg",
  "/apart4/WhatsApp Image 2026-02-28 at 1.55.31 PM.jpeg",
  "/apart4/WhatsApp Image 2026-02-28 at 1.55.33 PM.jpeg",
  "/apart4/WhatsApp Image 2026-02-28 at 1.55.35 PM.jpeg",
  "/apart4/WhatsApp Image 2026-02-28 at 1.55.37 PM.jpeg",
];
