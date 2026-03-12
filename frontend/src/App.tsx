import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import BookingPage from './pages/BookingPage';
import AdminDashboard from './pages/admin/AdminDashboard';
import { Calendar, LayoutDashboard, Clock, ShieldCheck } from 'lucide-react';

const Navigation = () => {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith('/admin');

  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center space-x-2 group">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg group-hover:rotate-12 transition-transform">
            <Calendar className="w-6 h-6" />
          </div>
          <span className="text-xl font-black text-gray-900 tracking-tighter uppercase">Schedul<span className="text-indigo-600">Pro</span></span>
        </Link>

        <div className="hidden md:flex items-center space-x-10">
          <Link 
            to="/" 
            className={`text-sm font-bold transition-colors ${!isAdmin ? 'text-indigo-600' : 'text-gray-500 hover:text-indigo-600'}`}
          >
            Book Appointment
          </Link>
          <Link 
            to="/admin" 
            className={`text-sm font-bold transition-colors ${isAdmin ? 'text-indigo-600' : 'text-gray-500 hover:text-indigo-600'} flex items-center`}
          >
            <ShieldCheck className="w-4 h-4 mr-1.5" /> Admin Panel
          </Link>
        </div>

        <div className="flex items-center space-x-4">
          <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center border border-gray-200 overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=100&h=100" 
              alt="User" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </nav>
  );
};

const Footer = () => (
  <footer className="bg-white border-t border-gray-100 py-12">
    <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
      <div className="flex items-center space-x-2">
        <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white">
          <Calendar className="w-5 h-5" />
        </div>
        <span className="text-lg font-black text-gray-900 tracking-tighter uppercase">Schedul<span className="text-indigo-600">Pro</span></span>
      </div>
      
      <p className="text-gray-400 text-sm font-medium">
        © 2026 SchedulPro Appointments. All rights reserved.
      </p>
      
      <div className="flex space-x-6">
        <a href="#" className="text-gray-400 hover:text-indigo-600 transition-colors">Privacy</a>
        <a href="#" className="text-gray-400 hover:text-indigo-600 transition-colors">Terms</a>
        <a href="#" className="text-gray-400 hover:text-indigo-600 transition-colors">Support</a>
      </div>
    </div>
  </footer>
);

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50 flex flex-col font-sans selection:bg-indigo-100 selection:text-indigo-900">
        <Navigation />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<BookingPage />} />
            <Route path="/admin" element={<AdminDashboard />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;