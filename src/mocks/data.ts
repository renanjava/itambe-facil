export interface Business {
  id: string;
  name: string;
  category: string;
  description: string;
  image: string;
  phone: string;
  whatsapp: string;
  address: string;
  isOpen: boolean;
  rating: number;
  priceRange: "$" | "$$" | "$$$";
  hours?: string;
}

export interface Promotion {
  id: string;
  businessId: string;
  businessName: string;
  title: string;
  description: string;
  image: string;
  validUntil: string;
  discount: string;
}

export interface Event {
  id: string;
  title: string;
  description: string;
  image: string;
  date: string;
  time: string;
  location: string;
  organizer: string;
}

export const mockRestaurants: Business[] = [
  {
    id: "1",
    name: "Pizzaria Bella Itália",
    category: "Pizzaria",
    description: "As melhores pizzas artesanais de Itambé",
    image: "/placeholder.svg",
    phone: "(33) 98765-4321",
    whatsapp: "5533987654321",
    address: "Rua Principal, 123 - Centro",
    isOpen: true,
    rating: 4.8,
    priceRange: "$$",
    hours: "18h - 23h",
  },
  {
    id: "2",
    name: "Lanchonete do Zé",
    category: "Lanchonete",
    description: "Lanches deliciosos e sucos naturais",
    image: "/placeholder.svg",
    phone: "(33) 98765-1234",
    whatsapp: "5533987651234",
    address: "Avenida Central, 456",
    isOpen: true,
    rating: 4.5,
    priceRange: "$",
    hours: "10h - 22h",
  },
  {
    id: "3",
    name: "Restaurante Sabor Mineiro",
    category: "Restaurante",
    description: "Comida mineira caseira e deliciosa",
    image: "/placeholder.svg",
    phone: "(33) 98765-5678",
    whatsapp: "5533987655678",
    address: "Rua das Flores, 789",
    isOpen: false,
    rating: 4.9,
    priceRange: "$$",
    hours: "11h - 15h",
  },
  {
    id: "4",
    name: "Bar do João",
    category: "Bar",
    description: "Petiscos e cerveja gelada",
    image: "/placeholder.svg",
    phone: "(33) 98765-9012",
    whatsapp: "5533987659012",
    address: "Praça da Matriz, 321",
    isOpen: true,
    rating: 4.6,
    priceRange: "$$",
    hours: "17h - 00h",
  },
];

export const mockStores: Business[] = [
  {
    id: "5",
    name: "Loja de Roupas Estilo",
    category: "Roupas",
    description: "Moda para toda a família",
    image: "/placeholder.svg",
    phone: "(33) 98765-3456",
    whatsapp: "5533987653456",
    address: "Rua Comercial, 234",
    isOpen: true,
    rating: 4.7,
    priceRange: "$$",
    hours: "9h - 18h",
  },
  {
    id: "6",
    name: "Eletrônicos Tech",
    category: "Eletrônicos",
    description: "Os melhores produtos de tecnologia",
    image: "/placeholder.svg",
    phone: "(33) 98765-7890",
    whatsapp: "5533987657890",
    address: "Avenida Tecnológica, 567",
    isOpen: true,
    rating: 4.4,
    priceRange: "$$$",
    hours: "9h - 19h",
  },
  {
    id: "7",
    name: "Mercadinho São José",
    category: "Mercado",
    description: "Produtos frescos e de qualidade",
    image: "/placeholder.svg",
    phone: "(33) 98765-2345",
    whatsapp: "5533987652345",
    address: "Rua do Comércio, 890",
    isOpen: true,
    rating: 4.8,
    priceRange: "$$",
    hours: "7h - 20h",
  },
];

export const mockServices: Business[] = [
  {
    id: "8",
    name: "Salão Beleza Pura",
    category: "Beleza",
    description: "Corte, escova, manicure e pedicure",
    image: "/placeholder.svg",
    phone: "(33) 98765-6789",
    whatsapp: "5533987656789",
    address: "Rua da Beleza, 456",
    isOpen: true,
    rating: 4.9,
    priceRange: "$$",
    hours: "9h - 18h",
  },
  {
    id: "9",
    name: "Oficina Mecânica Silva",
    category: "Mecânica",
    description: "Consertos e manutenção automotiva",
    image: "/placeholder.svg",
    phone: "(33) 98765-8901",
    whatsapp: "5533987658901",
    address: "Avenida Industrial, 123",
    isOpen: true,
    rating: 4.7,
    priceRange: "$$",
    hours: "8h - 17h",
  },
  {
    id: "10",
    name: "TechFix Informática",
    category: "Tecnologia",
    description: "Manutenção de computadores e celulares",
    image: "/placeholder.svg",
    phone: "(33) 98765-4567",
    whatsapp: "5533987654567",
    address: "Rua Digital, 789",
    isOpen: false,
    rating: 4.6,
    priceRange: "$",
    hours: "9h - 18h",
  },
];

export const mockPromotions: Promotion[] = [
  {
    id: "1",
    businessId: "1",
    businessName: "Pizzaria Bella Itália",
    title: "Pizza Grande + Refrigerante",
    description: "Promoção válida de terça a quinta",
    image: "/placeholder.svg",
    validUntil: "2025-12-31",
    discount: "20% OFF",
  },
  {
    id: "2",
    businessId: "2",
    businessName: "Lanchonete do Zé",
    title: "Combo Família",
    description: "4 lanches + 4 refrigerantes",
    image: "/placeholder.svg",
    validUntil: "2025-11-30",
    discount: "15% OFF",
  },
  {
    id: "3",
    businessId: "5",
    businessName: "Loja de Roupas Estilo",
    title: "Liquidação de Verão",
    description: "Até 50% de desconto em peças selecionadas",
    image: "/placeholder.svg",
    validUntil: "2025-12-15",
    discount: "50% OFF",
  },
];

export const mockEvents: Event[] = [
  {
    id: "1",
    title: "Festa Junina da Igreja",
    description: "Comidas típicas, música ao vivo e muita diversão",
    image: "/placeholder.svg",
    date: "2025-06-24",
    time: "18h",
    location: "Praça da Igreja Matriz",
    organizer: "Igreja Nossa Senhora",
  },
  {
    id: "2",
    title: "Show de Pagode",
    description: "Grande show com o melhor do pagode",
    image: "/placeholder.svg",
    date: "2025-11-30",
    time: "21h",
    location: "Bar do João",
    organizer: "Bar do João",
  },
  {
    id: "3",
    title: "Feira de Artesanato",
    description: "Produtos locais e artesanato da região",
    image: "/placeholder.svg",
    date: "2025-12-05",
    time: "9h",
    location: "Praça Central",
    organizer: "Prefeitura de Itambé",
  },
];
