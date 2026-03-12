import React, { useState, useEffect, useMemo } from 'react';
import { format } from 'date-fns';
import { 
  ChevronRight, 
  ChevronLeft, 
  CheckCircle2, 
  Calendar as CalendarIcon, 
  User, 
  Settings, 
  History,
  Sparkles
} from 'lucide-react';
import Calendar from '../components/Calendar';
import TimeSlotPicker from '../components/TimeSlotPicker';
import { ServiceCard, ProviderCard } from '../components/Cards';
import { dataService } from '../services/data.service';
import { Service, Provider, Appointment } from '../types';
import { generateTimeSlots } from '../lib/utils';

const BookingPage: React.FC = () => {
  // State
  const [step, setStep] = useState(1);
  const [services, setServices] = useState<Service[]>([]);
  const [providers, setProviders] = useState<Provider[]>([]);
  
  const [selectedService, setSelectedService] = useState<string | null>(null);
  const [selectedProvider, setSelectedProvider] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  
  const [customerInfo, setCustomerInfo] = useState({
    name: '',
    email: '',
    phone: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bookingConfirmed, setBookingConfirmed] = useState<Appointment | null>(null);

  // Load initial data
  useEffect(() => {
    setServices(dataService.getServices());
    setProviders(dataService.getProviders());
  }, []);

  // Filter providers based on service
  const filteredProviders = useMemo(() => {
    if (!selectedService) return [];
    return providers.filter(p => p.services.includes(selectedService));
  }, [selectedService, providers]);

  // Generate available slots
  const availableSlots = useMemo(() => {
    if (!selectedProvider || !selectedService) return [];
    
    const provider = providers.find(p => p.id === selectedProvider);
    const service = services.find(s => s.id === selectedService);
    
    if (!provider || !service) return [];

    // Get already booked slots for this provider and date
    const appointments = dataService.getAppointments();
    const booked = appointments
      .filter(a => a.providerId === selectedProvider && a.date === format(selectedDate, 'yyyy-MM-dd'))
      .map(a => a.startTime);

    return generateTimeSlots(
      provider.workingHours.start,
      provider.workingHours.end,
      service.duration,
      booked
    );
  }, [selectedProvider, selectedService, selectedDate, services, providers]);

  const handleBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedService || !selectedProvider || !selectedTime) return;

    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));

    const service = services.find(s => s.id === selectedService)!;
    const appointment: Appointment = {
      id: Math.random().toString(36).substr(2, 9),
      serviceId: selectedService,
      providerId: selectedProvider,
      customerName: customerInfo.name,
      customerEmail: customerInfo.email,
      customerPhone: customerInfo.phone,
      date: format(selectedDate, 'yyyy-MM-dd'),
      startTime: selectedTime,
      endTime: format(
        new Date(`2000-01-01T${selectedTime}:00`).getTime() + service.duration * 60000, 
        'HH:mm'
      ),
      status: 'confirmed',
      createdAt: new Date().toISOString()
    };

    dataService.saveAppointment(appointment);
    setBookingConfirmed(appointment);
    setIsSubmitting(false);
    setStep(5);
  };

  const nextStep = () => setStep(prev => Math.min(prev + 1, 4));
  const prevStep = () => setStep(prev => Math.max(prev - 1, 1));

  const renderStepIndicator = () => (
    <div className="flex items-center justify-between max-w-2xl mx-auto mb-12">
      {[1, 2, 3, 4].map((i) => (
        <div key={i} className="flex flex-col items-center flex-1 relative">
          <div 
            className={`
              w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all duration-300 z-10
              ${step >= i ? 'bg-indigo-600 text-white shadow-lg' : 'bg-gray-200 text-gray-500'}
              ${step === i ? 'ring-4 ring-indigo-100' : ''}
            `}
          >
            {step > i ? <CheckCircle2 className="w-6 h-6" /> : i}
          </div>
          <span className={`text-xs mt-2 font-medium ${step >= i ? 'text-indigo-600' : 'text-gray-400'}`}>
            {['Service', 'Provider', 'Time', 'Confirm'][i-1]}
          </span>
          {i < 4 && (
            <div 
              className={`absolute top-5 left-1/2 w-full h-1 -z-0 ${step > i ? 'bg-indigo-600' : 'bg-gray-200'}`}
            ></div>
          )}
        </div>
      ))}
    </div>
  );

  if (bookingConfirmed) {
    return (
      <div className="max-w-xl mx-auto py-20 px-4 text-center">
        <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-8 animate-bounce">
          <CheckCircle2 className="w-12 h-12 text-green-600" />
        </div>
        <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Booking Confirmed!</h1>
        <p className="text-lg text-gray-600 mb-8">
          Thank you, <span className="font-bold text-gray-900">{bookingConfirmed.customerName}</span>. 
          Your appointment with <span className="font-bold text-gray-900">{providers.find(p => p.id === bookingConfirmed.providerId)?.name}</span> has been successfully scheduled.
        </p>
        
        <div className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100 text-left mb-10">
          <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
            <Sparkles className="w-5 h-5 text-indigo-600 mr-2" />
            Appointment Details
          </h3>
          <div className="space-y-4">
            <div className="flex justify-between py-3 border-b border-gray-50">
              <span className="text-gray-500 font-medium">Service</span>
              <span className="text-gray-900 font-bold">{services.find(s => s.id === bookingConfirmed.serviceId)?.name}</span>
            </div>
            <div className="flex justify-between py-3 border-b border-gray-50">
              <span className="text-gray-500 font-medium">Date</span>
              <span className="text-gray-900 font-bold">{format(selectedDate, 'MMMM d, yyyy')}</span>
            </div>
            <div className="flex justify-between py-3 border-b border-gray-50">
              <span className="text-gray-500 font-medium">Time</span>
              <span className="text-gray-900 font-bold">{bookingConfirmed.startTime} - {bookingConfirmed.endTime}</span>
            </div>
          </div>
        </div>

        <button 
          onClick={() => window.location.reload()}
          className="bg-indigo-600 text-white px-8 py-4 rounded-2xl font-bold shadow-lg hover:bg-indigo-700 transition-all transform hover:scale-105"
        >
          Book Another Appointment
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto py-12 px-4">
      <div className="text-center mb-16">
        <h1 className="text-5xl font-extrabold text-gray-900 mb-4 tracking-tight">
          Book Your <span className="text-indigo-600">Appointment</span>
        </h1>
        <p className="text-xl text-gray-500 max-w-2xl mx-auto">
          Choose a service, your favorite specialist, and find a time that works for you in just a few clicks.
        </p>
      </div>

      {renderStepIndicator()}

      <div className="min-h-[500px]">
        {/* Step 1: Select Service */}
        {step === 1 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fadeIn">
            {services.map(service => (
              <ServiceCard 
                key={service.id} 
                service={service} 
                selected={selectedService === service.id}
                onSelect={(id) => {
                  setSelectedService(id);
                  nextStep();
                }}
              />
            ))}
          </div>
        )}

        {/* Step 2: Select Provider */}
        {step === 2 && (
          <div className="max-w-3xl mx-auto animate-fadeIn">
            <div className="grid grid-cols-1 gap-4">
              {filteredProviders.length > 0 ? (
                filteredProviders.map(provider => (
                  <ProviderCard 
                    key={provider.id} 
                    provider={provider} 
                    selected={selectedProvider === provider.id}
                    onSelect={(id) => {
                      setSelectedProvider(id);
                      nextStep();
                    }}
                  />
                ))
              ) : (
                <div className="text-center py-20 bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200">
                  <User className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500 font-medium">No providers available for this service.</p>
                </div>
              )}
            </div>
            <button 
              onClick={prevStep}
              className="mt-8 flex items-center text-gray-500 hover:text-indigo-600 font-bold transition-colors"
            >
              <ChevronLeft className="w-5 h-5 mr-1" /> Back to Services
            </button>
          </div>
        )}

        {/* Step 3: Select Date & Time */}
        {step === 3 && (
          <div className="flex flex-col lg:flex-row gap-12 animate-fadeIn">
            <div className="lg:w-1/2 flex justify-center">
              <Calendar 
                selectedDate={selectedDate} 
                onDateSelect={setSelectedDate} 
              />
            </div>
            <div className="lg:w-1/2">
              <div className="bg-white p-8 rounded-3xl shadow-xl border border-gray-50">
                <div className="flex items-center mb-6">
                  <CalendarIcon className="w-6 h-6 text-indigo-600 mr-2" />
                  <h3 className="text-2xl font-bold text-gray-900">
                    {format(selectedDate, 'EEEE, MMMM d')}
                  </h3>
                </div>
                <p className="text-gray-500 mb-8">Select an available time slot below:</p>
                <TimeSlotPicker 
                  slots={availableSlots} 
                  selectedSlot={selectedTime} 
                  onSlotSelect={(slot) => {
                    setSelectedTime(slot);
                    nextStep();
                  }} 
                />
              </div>
              <button 
                onClick={prevStep}
                className="mt-8 flex items-center text-gray-500 hover:text-indigo-600 font-bold transition-colors"
              >
                <ChevronLeft className="w-5 h-5 mr-1" /> Back to Providers
              </button>
            </div>
          </div>
        )}

        {/* Step 4: Final Confirmation */}
        {step === 4 && (
          <div className="max-w-4xl mx-auto flex flex-col md:flex-row gap-12 animate-fadeIn">
            <div className="md:w-1/2">
              <h2 className="text-3xl font-extrabold text-gray-900 mb-8">Your Information</h2>
              <form onSubmit={handleBooking} className="space-y-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Full Name</label>
                  <input 
                    type="text" 
                    required
                    value={customerInfo.name}
                    onChange={(e) => setCustomerInfo({...customerInfo, name: e.target.value})}
                    placeholder="Enter your full name"
                    className="w-full px-5 py-4 rounded-2xl bg-gray-50 border border-gray-200 focus:ring-4 focus:ring-indigo-100 focus:border-indigo-600 outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Email Address</label>
                  <input 
                    type="email" 
                    required
                    value={customerInfo.email}
                    onChange={(e) => setCustomerInfo({...customerInfo, email: e.target.value})}
                    placeholder="name@example.com"
                    className="w-full px-5 py-4 rounded-2xl bg-gray-50 border border-gray-200 focus:ring-4 focus:ring-indigo-100 focus:border-indigo-600 outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Phone Number</label>
                  <input 
                    type="tel" 
                    required
                    value={customerInfo.phone}
                    onChange={(e) => setCustomerInfo({...customerInfo, phone: e.target.value})}
                    placeholder="+1 (555) 000-0000"
                    className="w-full px-5 py-4 rounded-2xl bg-gray-50 border border-gray-200 focus:ring-4 focus:ring-indigo-100 focus:border-indigo-600 outline-none transition-all"
                  />
                </div>
                
                <div className="pt-4">
                  <button 
                    type="submit"
                    disabled={isSubmitting}
                    className={`
                      w-full py-5 rounded-2xl font-extrabold text-lg text-white shadow-xl transition-all flex items-center justify-center
                      ${isSubmitting ? 'bg-indigo-400 cursor-wait' : 'bg-indigo-600 hover:bg-indigo-700 hover:scale-[1.02]'}
                    `}
                  >
                    {isSubmitting ? 'Processing...' : 'Confirm Appointment'}
                  </button>
                  <p className="text-xs text-center text-gray-400 mt-4">
                    By clicking "Confirm Appointment", you agree to our terms and conditions.
                  </p>
                </div>
              </form>
            </div>

            <div className="md:w-1/2">
              <div className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100 sticky top-8">
                <h3 className="text-xl font-bold text-gray-900 mb-6">Booking Summary</h3>
                <div className="space-y-6">
                  <div className="flex items-start">
                    <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600 mr-4 shrink-0">
                      <Settings className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">Service</p>
                      <p className="text-gray-900 font-bold">{services.find(s => s.id === selectedService)?.name}</p>
                      <p className="text-sm text-gray-500">{services.find(s => s.id === selectedService)?.duration} mins • ${services.find(s => s.id === selectedService)?.price}</p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600 mr-4 shrink-0">
                      <User className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">Specialist</p>
                      <p className="text-gray-900 font-bold">{providers.find(p => p.id === selectedProvider)?.name}</p>
                      <p className="text-sm text-gray-500">{providers.find(p => p.id === selectedProvider)?.title}</p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600 mr-4 shrink-0">
                      <CalendarIcon className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">Date & Time</p>
                      <p className="text-gray-900 font-bold">{format(selectedDate, 'EEEE, MMMM d')}</p>
                      <p className="text-sm text-gray-900 font-bold">{selectedTime}</p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-8 border-t border-gray-100">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-500">Service Fee</span>
                    <span className="text-gray-900 font-medium">${services.find(s => s.id === selectedService)?.price}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-500">Taxes</span>
                    <span className="text-gray-900 font-medium">$0.00</span>
                  </div>
                  <div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-100">
                    <span className="text-xl font-bold text-gray-900">Total</span>
                    <span className="text-2xl font-black text-indigo-600">${services.find(s => s.id === selectedService)?.price}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BookingPage;
