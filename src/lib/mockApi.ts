import {
  mockRestaurants,
  mockStores,
  mockServices,
  mockPromotions,
  mockEvents,
  type Business,
  type Promotion,
  type Event,
} from "@/mocks/data";

const delay = (ms: number = 800) => new Promise((resolve) => setTimeout(resolve, ms));

export const getRestaurants = async (): Promise<Business[]> => {
  await delay();
  return mockRestaurants;
};

export const getStores = async (): Promise<Business[]> => {
  await delay();
  return mockStores;
};

export const getServices = async (): Promise<Business[]> => {
  await delay();
  return mockServices;
};

export const getPromotions = async (): Promise<Promotion[]> => {
  await delay();
  return mockPromotions;
};

export const getEvents = async (): Promise<Event[]> => {
  await delay();
  return mockEvents;
};

export const getPopularPlaces = async (): Promise<Business[]> => {
  await delay();
  return [...mockRestaurants, ...mockStores, ...mockServices]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 6);
};

export const getBusinessById = async (id: string): Promise<Business | undefined> => {
  await delay(500);
  const allBusinesses = [...mockRestaurants, ...mockStores, ...mockServices];
  return allBusinesses.find((b) => b.id === id);
};

// Comerciante APIs
export interface DashboardStats {
  views: number;
  clicks: number;
  promotions: number;
  rating: number;
}

export const getDashboardStats = async (): Promise<DashboardStats> => {
  await delay();
  return {
    views: 1243,
    clicks: 342,
    promotions: 3,
    rating: 4.8,
  };
};

export const getComerciantePromotions = async (): Promise<Promotion[]> => {
  await delay();
  return mockPromotions.filter((p) => p.businessId === "1");
};

export const getComercianteEvents = async (): Promise<Event[]> => {
  await delay();
  return mockEvents.filter((e) => e.organizer === "Bar do João");
};

export const updateBusiness = async (data: Partial<Business>): Promise<boolean> => {
  await delay(1000);
  console.log("Atualizando negócio:", data);
  return true;
};

export const createPromotion = async (data: Omit<Promotion, "id">): Promise<boolean> => {
  await delay(1000);
  console.log("Criando promoção:", data);
  return true;
};

export const updatePromotion = async (id: string, data: Partial<Promotion>): Promise<boolean> => {
  await delay(1000);
  console.log("Atualizando promoção:", id, data);
  return true;
};

export const deletePromotion = async (id: string): Promise<boolean> => {
  await delay(800);
  console.log("Deletando promoção:", id);
  return true;
};

export const createEvent = async (data: Omit<Event, "id">): Promise<boolean> => {
  await delay(1000);
  console.log("Criando evento:", data);
  return true;
};

export const updateEvent = async (id: string, data: Partial<Event>): Promise<boolean> => {
  await delay(1000);
  console.log("Atualizando evento:", id, data);
  return true;
};

export const deleteEvent = async (id: string): Promise<boolean> => {
  await delay(800);
  console.log("Deletando evento:", id);
  return true;
};

export const loginComerciante = async (email: string, password: string): Promise<boolean> => {
  await delay(1000);
  console.log("Login:", email, password);
  // Mock: aceita qualquer login
  return email.length > 0 && password.length > 0;
};
