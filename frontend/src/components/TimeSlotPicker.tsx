import React from 'react';
import { Clock } from 'lucide-react';

interface TimeSlotPickerProps {
  slots: string[];
  selectedSlot: string | null;
  onSlotSelect: (slot: string) => void;
  loading?: boolean;
}

const TimeSlotPicker: React.FC<TimeSlotPickerProps> = ({ slots, selectedSlot, onSlotSelect, loading }) => {
  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-12 space-y-4">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
        <p className="text-gray-500 text-sm">Finding available slots...</p>
      </div>
    );
  }

  if (slots.length === 0) {
    return (
      <div className="text-center py-12 bg-gray-50 rounded-xl border-2 border-dashed border-gray-200">
        <Clock className="w-12 h-12 text-gray-300 mx-auto mb-4" />
        <p className="text-gray-500">No available slots for this date.</p>
        <p className="text-xs text-gray-400 mt-1">Please try another date or provider.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
      {slots.map((slot) => {
        const isSelected = selectedSlot === slot;
        return (
          <button
            key={slot}
            onClick={() => onSlotSelect(slot)}
            className={`
              py-3 px-4 rounded-xl text-sm font-medium transition-all duration-200 border
              ${isSelected 
                ? 'bg-indigo-600 border-indigo-600 text-white shadow-md transform scale-105' 
                : 'bg-white border-gray-200 text-gray-700 hover:border-indigo-400 hover:bg-indigo-50'
              }
            `}
          >
            {slot}
          </button>
        );
      })}
    </div>
  );
};

export default TimeSlotPicker;
