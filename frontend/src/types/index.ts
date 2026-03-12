export interface Service {
  id: string;
  name: string;
  description: string;
  duration: number; // in minutes
  price: number;
  category: string;
}

export interface Provider {
  id: string;
  name: string;
  title: string;
  avatar: string;
  bio: string;
  services: string[]; // service IDs
  workingHours: {
    start: string; // "09:00"
    end: string;   // "17:00"
  };
}

export interface Appointment {
  id: string;
  serviceId: string;
  providerId: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  date: string; // ISO string
  startTime: string; // "10:00"
  endTime: string;   // "11:00"
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  createdAt: string;
}

export interface TimeSlot {
  time: string;
  available: boolean;
}
