import React, { useState, useEffect } from 'react';
import { 
  Users, 
  Settings, 
  History, 
  Calendar as CalendarIcon, 
  Plus, 
  Search,
  CheckCircle,
  XCircle,
  Clock,
  ExternalLink,
  ChevronRight
} from 'lucide-react';
import { dataService } from '../../services/data.service';
import { Appointment, Service, Provider } from '../../types';
import { format } from 'date-fns';

const AdminDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'appointments' | 'services' | 'providers'>('appointments');
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [providers, setProviders] = useState<Provider[]>([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    setAppointments(dataService.getAppointments().sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
    setServices(dataService.getServices());
    setProviders(dataService.getProviders());
  };

  const handleStatusChange = (id: string, status: Appointment['status']) => {
    dataService.updateAppointmentStatus(id, status);
    loadData();
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this appointment?')) {
      dataService.deleteAppointment(id);
      loadData();
    }
  };

  const getStatusBadge = (status: Appointment['status']) => {
    switch (status) {
      case 'confirmed':
        return <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold uppercase">Confirmed</span>;
      case 'cancelled':
        return <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-xs font-bold uppercase">Cancelled</span>;
      case 'completed':
        return <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-bold uppercase">Completed</span>;
      default:
        return <span className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-xs font-bold uppercase">Pending</span>;
    }
  };

  return (
    <div className="max-w-7xl mx-auto py-10 px-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
        <div>
          <h1 className="text-4xl font-black text-gray-900 tracking-tight">Admin <span className="text-indigo-600">Dashboard</span></h1>
          <p className="text-gray-500 mt-1 font-medium">Manage your bookings, services, and team.</p>
        </div>
        
        <div className="flex bg-white p-1 rounded-2xl shadow-sm border border-gray-100">
          <button 
            onClick={() => setActiveTab('appointments')}
            className={`px-6 py-3 rounded-xl text-sm font-bold transition-all ${activeTab === 'appointments' ? 'bg-indigo-600 text-white shadow-lg' : 'text-gray-500 hover:text-indigo-600'}`}
          >
            <History className="w-4 h-4 inline mr-2" /> Bookings
          </button>
          <button 
            onClick={() => setActiveTab('services')}
            className={`px-6 py-3 rounded-xl text-sm font-bold transition-all ${activeTab === 'services' ? 'bg-indigo-600 text-white shadow-lg' : 'text-gray-500 hover:text-indigo-600'}`}
          >
            <Settings className="w-4 h-4 inline mr-2" /> Services
          </button>
          <button 
            onClick={() => setActiveTab('providers')}
            className={`px-6 py-3 rounded-xl text-sm font-bold transition-all ${activeTab === 'providers' ? 'bg-indigo-600 text-white shadow-lg' : 'text-gray-500 hover:text-indigo-600'}`}
          >
            <Users className="w-4 h-4 inline mr-2" /> Staff
          </button>
        </div>
      </div>

      <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden min-h-[600px]">
        {activeTab === 'appointments' && (
          <div className="p-6">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-bold text-gray-900">Recent Appointments</h2>
              <div className="relative">
                <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input 
                  type="text" 
                  placeholder="Search bookings..." 
                  className="pl-10 pr-4 py-2 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-indigo-100 outline-none w-64"
                />
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-gray-50">
                    <th className="px-4 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Customer</th>
                    <th className="px-4 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Service</th>
                    <th className="px-4 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Specialist</th>
                    <th className="px-4 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Schedule</th>
                    <th className="px-4 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Status</th>
                    <th className="px-4 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {appointments.length > 0 ? appointments.map((apt) => (
                    <tr key={apt.id} className="hover:bg-gray-50/50 transition-colors group">
                      <td className="px-4 py-5">
                        <div className="font-bold text-gray-900">{apt.customerName}</div>
                        <div className="text-xs text-gray-400">{apt.customerEmail}</div>
                      </td>
                      <td className="px-4 py-5">
                        <div className="text-sm font-medium text-gray-700">
                          {services.find(s => s.id === apt.serviceId)?.name}
                        </div>
                      </td>
                      <td className="px-4 py-5">
                        <div className="flex items-center">
                          <img 
                            src={providers.find(p => p.id === apt.providerId)?.avatar} 
                            alt="" 
                            className="w-8 h-8 rounded-full object-cover mr-2"
                          />
                          <span className="text-sm font-medium text-gray-700">{providers.find(p => p.id === apt.providerId)?.name}</span>
                        </div>
                      </td>
                      <td className="px-4 py-5">
                        <div className="text-sm font-bold text-gray-900">{format(new Date(apt.date), 'MMM d, yyyy')}</div>
                        <div className="text-xs text-indigo-600 font-bold">{apt.startTime} - {apt.endTime}</div>
                      </td>
                      <td className="px-4 py-5">
                        {getStatusBadge(apt.status)}
                      </td>
                      <td className="px-4 py-5 text-right">
                        <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          {apt.status === 'confirmed' && (
                            <button 
                              onClick={() => handleStatusChange(apt.id, 'completed')}
                              className="p-2 hover:bg-green-100 text-green-600 rounded-lg transition-colors"
                              title="Mark as Completed"
                            >
                              <CheckCircle className="w-5 h-5" />
                            </button>
                          )}
                          <button 
                            onClick={() => handleStatusChange(apt.id, 'cancelled')}
                            className="p-2 hover:bg-red-100 text-red-600 rounded-lg transition-colors"
                            title="Cancel Booking"
                          >
                            <XCircle className="w-5 h-5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  )) : (
                    <tr>
                      <td colSpan={6} className="py-20 text-center text-gray-400 italic font-medium">
                        No appointments found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'services' && (
          <div className="p-8">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-bold text-gray-900">Service Management</h2>
              <button className="bg-indigo-600 text-white px-5 py-2.5 rounded-xl font-bold text-sm shadow-lg hover:bg-indigo-700 flex items-center">
                <Plus className="w-4 h-4 mr-2" /> Add New Service
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map(service => (
                <div key={service.id} className="p-6 rounded-2xl border border-gray-100 bg-white hover:shadow-lg transition-all">
                  <div className="flex justify-between mb-4">
                    <span className="px-3 py-1 bg-indigo-50 text-indigo-600 rounded-lg text-xs font-bold">{service.category}</span>
                    <span className="text-lg font-black text-gray-900">${service.price}</span>
                  </div>
                  <h3 className="font-bold text-gray-900 text-lg mb-2">{service.name}</h3>
                  <p className="text-sm text-gray-500 mb-4 line-clamp-2">{service.description}</p>
                  <div className="flex items-center text-xs text-gray-400 font-bold">
                    <Clock className="w-4 h-4 mr-1" /> {service.duration} MINS
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'providers' && (
          <div className="p-8">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-bold text-gray-900">Staff Profiles</h2>
              <button className="bg-indigo-600 text-white px-5 py-2.5 rounded-xl font-bold text-sm shadow-lg hover:bg-indigo-700 flex items-center">
                <Plus className="w-4 h-4 mr-2" /> Add Staff Member
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {providers.map(provider => (
                <div key={provider.id} className="p-6 rounded-2xl border border-gray-100 bg-white hover:shadow-lg transition-all text-center">
                  <img src={provider.avatar} alt={provider.name} className="w-24 h-24 rounded-full mx-auto mb-4 object-cover ring-4 ring-indigo-50" />
                  <h3 className="font-black text-gray-900 text-xl mb-1">{provider.name}</h3>
                  <p className="text-indigo-600 font-bold text-sm mb-4">{provider.title}</p>
                  <div className="bg-gray-50 rounded-xl p-3 flex justify-around text-xs font-bold text-gray-500">
                    <div>
                      <p className="text-gray-400 uppercase tracking-tighter mb-1">Hours</p>
                      <p className="text-gray-900">{provider.workingHours.start} - {provider.workingHours.end}</p>
                    </div>
                    <div className="border-l border-gray-200"></div>
                    <div>
                      <p className="text-gray-400 uppercase tracking-tighter mb-1">Services</p>
                      <p className="text-gray-900">{provider.services.length}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
