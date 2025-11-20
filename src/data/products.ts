export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  savingsAmount?: number;
  discount?: number;
  image: string;
  category: "sala" | "comedores" | "dormitorios" | "estudio" | "decoracion";
  reference?: string;
  description?: string;
}

export const products: Product[] = [
  {
    id: "1",
    name: "Silla Reclinable Duo Eléctrica Country Beige",
    price: 1999000,
    originalPrice: 2395000,
    savingsAmount: 396000,
    discount: 16,
    image: "https://images.unsplash.com/photo-1565058650109-849d383455ef?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBmdXJuaXR1cmUlMjBsaXZpbmclMjByb29tfGVufDF8fHx8MTc2MzU4ODk3MXww&ixlib=rb-4.1.0&q=80&w=1080",
    category: "sala",
    reference: "RCL-001",
    description: "Silla reclinable eléctrica con acabado en tela country beige, perfecta para tu sala de estar."
  },
  {
    id: "2",
    name: "Mesa Centro Sion Rectangular Roble",
    price: 1161300,
    originalPrice: 1477700,
    savingsAmount: 316400,
    discount: 21,
    image: "https://images.unsplash.com/photo-1611633332753-d1e2f695aa3c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaW5pbmclMjB0YWJsZSUyMGNoYWlyc3xlbnwxfHx8fDE3NjM1MzUwMTV8MA&ixlib=rb-4.1.0&q=80&w=1080",
    category: "sala",
    reference: "SR-1144-300",
    description: "Mesa de centro rectangular con tapa de chapa de roble de veta natural, ensamblada por un borde perimetral de madera con hilos de roble ensamblados de manera artesanal."
  },
  {
    id: "3",
    name: "Cama Doble Sion Roble",
    price: 2420300,
    originalPrice: 2900000,
    savingsAmount: 479700,
    discount: 17,
    image: "https://images.unsplash.com/photo-1593069431672-f903a33c286f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWRyb29tJTIwZnVybml0dXJlJTIwd29vZHxlbnwxfHx8fDE3NjM1ODg5NzJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
    category: "dormitorios",
    reference: "CD-2145",
    description: "Cama doble con acabado en roble natural, diseño moderno y elegante."
  },
  {
    id: "4",
    name: "Sofá 2 Ptos Royal Catania Crema",
    price: 1749900,
    originalPrice: 2100000,
    savingsAmount: 350100,
    discount: 17,
    image: "https://images.unsplash.com/photo-1681394949029-fb3d12e96650?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBzb2ZhJTIwYmVpZ2V8ZW58MXx8fHwxNzYzNTQ0MDY0fDA&ixlib=rb-4.1.0&q=80&w=1080",
    category: "sala",
    reference: "SF-3421",
    description: "Sofá de 2 puestos con tapizado en tela catania color crema, ideal para espacios modernos."
  },
  {
    id: "5",
    name: "Mesa de Comedor Oslo 6 Puestos",
    price: 2299000,
    originalPrice: 2799000,
    savingsAmount: 500000,
    discount: 18,
    image: "https://images.unsplash.com/photo-1611633332753-d1e2f695aa3c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaW5pbmclMjB0YWJsZSUyMGNoYWlyc3xlbnwxfHx8fDE3NjM1MzUwMTV8MA&ixlib=rb-4.1.0&q=80&w=1080",
    category: "comedores",
    reference: "MC-6742",
    description: "Mesa de comedor con capacidad para 6 personas, diseño escandinavo moderno."
  },
  {
    id: "6",
    name: "Escritorio Modular Home Office",
    price: 1450000,
    originalPrice: 1800000,
    savingsAmount: 350000,
    discount: 19,
    image: "https://images.unsplash.com/photo-1700451761308-ec56f93c82be?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvZmZpY2UlMjBkZXNrJTIwd29ya3NwYWNlfGVufDF8fHx8MTc2MzUwMjkwMXww&ixlib=rb-4.1.0&q=80&w=1080",
    category: "estudio",
    reference: "ES-9012",
    description: "Escritorio modular perfecto para home office, con amplio espacio de almacenamiento."
  },
  {
    id: "7",
    name: "Set Decoración Plantas y Macetas",
    price: 299000,
    originalPrice: 450000,
    savingsAmount: 151000,
    discount: 34,
    image: "https://images.unsplash.com/photo-1677751235741-4165995692dc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob21lJTIwZGVjb3IlMjBwbGFudHN8ZW58MXx8fHwxNzYzNTQyMDg1fDA&ixlib=rb-4.1.0&q=80&w=1080",
    category: "decoracion",
    reference: "DC-1234",
    description: "Set de plantas decorativas con macetas modernas, ideal para dar vida a tu hogar."
  },
  {
    id: "8",
    name: "Cómoda 3 Cajones Nórdica Roble",
    price: 899000,
    originalPrice: 1200000,
    savingsAmount: 301000,
    discount: 25,
    image: "https://images.unsplash.com/photo-1593069431672-f903a33c286f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWRyb29tJTIwZnVybml0dXJlJTIwd29vZHxlbnwxfHx8fDE3NjM1ODg5NzJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
    category: "dormitorios",
    reference: "CM-5678",
    description: "Cómoda de 3 cajones con diseño nórdico en acabado roble natural."
  },
  {
    id: "9",
    name: "Sofá Modular Oslo 3 Módulos Marfil",
    price: 3299000,
    originalPrice: 4100000,
    savingsAmount: 801000,
    discount: 20,
    image: "https://images.unsplash.com/photo-1681394949029-fb3d12e96650?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBzb2ZhJTIwYmVpZ2V8ZW58MXx8fHwxNzYzNTQ0MDY0fDA&ixlib=rb-4.1.0&q=80&w=1080",
    category: "sala",
    reference: "SM-7890",
    description: "Sofá modular de 3 módulos con tapizado color marfil, máximo confort y estilo."
  },
  {
    id: "10",
    name: "Mesa de Noche Moderna 2 Niveles",
    price: 459000,
    originalPrice: 590000,
    savingsAmount: 131000,
    discount: 22,
    image: "https://images.unsplash.com/photo-1593069431672-f903a33c286f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWRyb29tJTIwZnVybml0dXJlJTIwd29vZHxlbnwxfHx8fDE3NjM1ODg5NzJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
    category: "dormitorios",
    reference: "MN-3456",
    description: "Mesa de noche moderna con 2 niveles de almacenamiento, perfecta para tu habitación."
  },
  {
    id: "11",
    name: "Silla Ejecutiva Ergonómica Negra",
    price: 679000,
    originalPrice: 850000,
    savingsAmount: 171000,
    discount: 20,
    image: "https://images.unsplash.com/photo-1700451761308-ec56f93c82be?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvZmZpY2UlMjBkZXNrJTIwd29ya3NwYWNlfGVufDF8fHx8MTc2MzUwMjkwMXww&ixlib=rb-4.1.0&q=80&w=1080",
    category: "estudio",
    reference: "SE-2468",
    description: "Silla ejecutiva ergonómica con soporte lumbar, ideal para largas jornadas de trabajo."
  },
  {
    id: "12",
    name: "Buffet Comedor Moderno 4 Puertas",
    price: 1899000,
    originalPrice: 2400000,
    savingsAmount: 501000,
    discount: 21,
    image: "https://images.unsplash.com/photo-1611633332753-d1e2f695aa3c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaW5pbmclMjB0YWJsZSUyMGNoYWlyc3xlbnwxfHx8fDE3NjM1MzUwMTV8MA&ixlib=rb-4.1.0&q=80&w=1080",
    category: "comedores",
    reference: "BF-1357",
    description: "Buffet moderno con 4 puertas, amplio espacio de almacenamiento para tu comedor."
  }
];
