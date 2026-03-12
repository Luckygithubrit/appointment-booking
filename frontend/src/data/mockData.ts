import { Service, Provider } from '../types';

export const initialServices: Service[] = [
  {
    id: 's1',
    name: 'General Consultation',
    description: 'A standard health checkup and general consultation.',
    duration: 30,
    price: 50,
    category: 'Medical',
  },
  {
    id: 's2',
    name: 'Teeth Cleaning',
    description: 'Professional dental cleaning and checkup.',
    duration: 45,
    price: 120,
    category: 'Dental',
  },
  {
    id: 's3',
    name: 'Psychotherapy Session',
    description: 'One-on-one therapy session with a licensed professional.',
    duration: 60,
    price: 150,
    category: 'Mental Health',
  },
  {
    id: 's4',
    name: 'Physiotherapy',
    description: 'Rehabilitation and muscle strengthening session.',
    duration: 45,
    price: 90,
    category: 'Rehabilitation',
  },
];

export const initialProviders: Provider[] = [
  {
    id: 'p1',
    name: 'Dr. Sarah Johnson',
    title: 'General Practitioner',
    avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=200&h=200',
    bio: 'Specializing in preventative care and family medicine.',
    services: ['s1'],
    workingHours: { start: '09:00', end: '17:00' },
  },
  {
    id: 'p2',
    name: 'Dr. Michael Chen',
    title: 'Senior Dentist',
    avatar: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=200&h=200',
    bio: 'Expert in restorative dentistry and cosmetic procedures.',
    services: ['s2'],
    workingHours: { start: '10:00', end: '18:00' },
  },
  {
    id: 'p3',
    name: 'Dr. Emily Brooks',
    title: 'Clinical Psychologist',
    avatar: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=200&h=200',
    bio: 'Helping patients navigate anxiety and depression.',
    services: ['s3'],
    workingHours: { start: '08:00', end: '16:00' },
  },
];
