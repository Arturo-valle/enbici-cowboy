// Enbici Nicaragua — Navigation Data

export interface NavItem {
  label: string;
  link: string;
  children?: NavItem[];
}

export const mainNav: NavItem[] = [
  {
    label: 'Bicicletas',
    link: '#',
    children: [
      { label: 'GW Zebra', link: '/bicicletas/gw-zebra' },
      { label: 'GW Ocelot', link: '/bicicletas/gw-ocelot' },
      { label: 'Ver todas', link: '/bicicletas' },
    ],
  },
  { label: 'Taller', link: '/taller' },
  { label: 'Accesorios', link: '/accesorios' },
  { label: 'Nosotros', link: '/nosotros' },
  { label: 'Contacto', link: '/contacto' },
]

export const announcementBar = [
  '🎉 20% de descuento en la GW Zebra — ¡Por tiempo limitado!',
  '🔧 Taller especializado — Cuidamos tu inversión',
  '🚲 ¿Qué bici es para vos? Hacé el quiz',
]
