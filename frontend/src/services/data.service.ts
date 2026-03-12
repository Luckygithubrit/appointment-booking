import { Service, Provider, Appointment } from '../types';
import { initialServices, initialProviders } from '../data/mockData';

const SERVICES_KEY = 'booking_services';
const PROVIDERS_KEY = 'booking_providers';
const APPOINTMENTS_KEY = 'booking_appointments';

export const dataService = {
  getServices: (): Service[] => {
    const data = localStorage.getItem(SERVICES_KEY);
    if (!data) {
      localStorage.setItem(SERVICES_KEY, JSON.stringify(initialServices));
      return initialServices;
    }
    return JSON.parse(data);
  },

  getProviders: (): Provider[] => {
    const data = localStorage.getItem(PROVIDERS_KEY);
    if (!data) {
      localStorage.setItem(PROVIDERS_KEY, JSON.stringify(initialProviders));
      return initialProviders;
    }
    return JSON.parse(data);
  },

  getAppointments: (): Appointment[] => {
    const data = localStorage.getItem(APPOINTMENTS_KEY);
    return data ? JSON.parse(data) : [];
  },

  saveAppointment: (appointment: Appointment) => {
    const appointments = dataService.getAppointments();
    appointments.push(appointment);
    localStorage.setItem(APPOINTMENTS_KEY, JSON.stringify(appointments));
  },

  updateAppointmentStatus: (id: string, status: Appointment['status']) => {
    const appointments = dataService.getAppointments();
    const index = appointments.findIndex(a => a.id === id);
    if (index !== -1) {
      appointments[index].status = status;
      localStorage.setItem(APPOINTMENTS_KEY, JSON.stringify(appointments));
    }
  },

  deleteAppointment: (id: string) => {
    const appointments = dataService.getAppointments().filter(a => a.id !== id);
    localStorage.setItem(APPOINTMENTS_KEY, JSON.stringify(appointments));
  },

  // Admin methods
  addService: (service: Service) => {
    const services = dataService.getServices();
    services.push(service);
    localStorage.setItem(SERVICES_KEY, JSON.stringify(services));
  },

  addProvider: (provider: Provider) => {
    const providers = dataService.getProviders();
    providers.push(provider);
    localStorage.setItem(PROVIDERS_KEY, JSON.stringify(providers));
  }
};
