// Enbici Nicaragua — Products Data
// Maps to Cowboy.com product sections

export interface Product {
  id: string;
  name: string;
  tagline: string;
  description: string;
  specs: string[];
  delivery: string;
  image: string;
  images: string[];
  category: 'mountain' | 'urban' | 'kids' | 'road';
  tabLabel: string;
}

export const products: Product[] = [
  {
    id: 'gw-zebra',
    name: 'GW Zebra',
    tagline: 'La favorita de la familia',
    description: 'Diseñada para quienes buscan aventura y confianza en cada camino. La GW Zebra combina durabilidad, confort y un diseño que inspira a pedalear.',
    specs: [
      'Cuadro liviano de aluminio',
      'Frenos de disco mecánicos',
      'Suspensión delantera con lockout',
      '21 velocidades Shimano',
      'Rines 26" o 27.5"',
      'Ideal para ciudad y montaña',
    ],
    delivery: 'Disponible en tienda',
    image: '/images/products/gw-zebra.jpg',
    images: [
      '/images/products/gw-zebra.jpg',
      '/images/products/gw-zebra-2.jpg',
    ],
    category: 'mountain',
    tabLabel: 'Zebra',
  },
  {
    id: 'gw-ocelot',
    name: 'GW Ocelot',
    tagline: 'Rendimiento sin límites',
    description: 'Para los que buscan más. La GW Ocelot ofrece componentes superiores y un diseño agresivo que domina cualquier terreno.',
    specs: [
      'Cuadro de aluminio reforzado',
      'Frenos de disco hidráulicos',
      'Suspensión delantera con ajuste',
      'Transmisión 2x9 velocidades',
      'Rines 29" para mayor rodado',
      'Pintura de alta durabilidad',
    ],
    delivery: 'Disponible en tienda',
    image: '/images/products/gw-ocelot.jpg',
    images: [
      '/images/products/gw-ocelot.jpg',
      '/images/products/gw-ocelot-2.jpg',
    ],
    category: 'mountain',
    tabLabel: 'Ocelot',
  },
];

export const featuredProduct = products[0]; // GW Zebra as hero product
export const secondaryProduct = products[1]; // GW Ocelot as secondary
