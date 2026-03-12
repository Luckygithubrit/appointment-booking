import React from 'react';
import { Service, Provider } from '../types';
import { Clock, Tag, User, Star } from 'lucide-react';

interface ServiceCardProps {
  service: Service;
  selected: boolean;
  onSelect: (id: string) => void;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({ service, selected, onSelect }) => {
  return (
    <div 
      onClick={() => onSelect(service.id)}
      className={`
        relative p-5 rounded-2xl border-2 cursor-pointer transition-all duration-300
        ${selected 
          ? 'border-indigo-600 bg-indigo-50/50 shadow-md ring-1 ring-indigo-600' 
          : 'border-gray-100 bg-white hover:border-indigo-200 hover:shadow-lg'
        }
      `}
    >
      <div className="flex justify-between items-start mb-3">
        <div className={`p-2 rounded-lg ${selected ? 'bg-indigo-600 text-white' : 'bg-indigo-100 text-indigo-600'}`}>
          <Tag className="w-5 h-5" />
        </div>
        <span className="text-xl font-bold text-gray-900">${service.price}</span>
      </div>
      <h3 className="text-lg font-bold text-gray-900 mb-1">{service.name}</h3>
      <p className="text-sm text-gray-500 mb-4 line-clamp-2">{service.description}</p>
      <div className="flex items-center text-xs font-medium text-gray-400">
        <Clock className="w-4 h-4 mr-1" />
        {service.duration} mins
        <span className="mx-2 text-gray-300">•</span>
        <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded-md">{service.category}</span>
      </div>
    </div>
  );
};

interface ProviderCardProps {
  provider: Provider;
  selected: boolean;
  onSelect: (id: string) => void;
}

export const ProviderCard: React.FC<ProviderCardProps> = ({ provider, selected, onSelect }) => {
  return (
    <div 
      onClick={() => onSelect(provider.id)}
      className={`
        flex items-center p-4 rounded-2xl border-2 cursor-pointer transition-all duration-300
        ${selected 
          ? 'border-indigo-600 bg-indigo-50/50 shadow-md ring-1 ring-indigo-600' 
          : 'border-gray-100 bg-white hover:border-indigo-200 hover:shadow-lg'
        }
      `}
    >
      <img 
        src={provider.avatar} 
        alt={provider.name} 
        className="w-16 h-16 rounded-full object-cover mr-4 ring-2 ring-white shadow-sm"
      />
      <div className="flex-1">
        <h3 className="text-md font-bold text-gray-900">{provider.name}</h3>
        <p className="text-xs text-indigo-600 font-medium mb-1">{provider.title}</p>
        <div className="flex items-center text-xs text-yellow-500">
          <Star className="w-3 h-3 fill-current mr-1" />
          <span className="font-bold">4.9</span>
          <span className="text-gray-400 ml-1">(120+ reviews)</span>
        </div>
      </div>
      {selected && (
        <div className="w-6 h-6 bg-indigo-600 rounded-full flex items-center justify-center">
          <div className="w-2 h-2 bg-white rounded-full"></div>
        </div>
      )}
    </div>
  );
};
