import React, { useState } from 'react';
import { Tag, Plane, Clock, MapPin } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function FlightCard({ flight, from, to, onBookFlight }) {
  const [isHovered, setIsHovered] = useState(false);
  const navigate = useNavigate();

  const formatPrice = (price) => {
    return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  };

  const formatTime = (time) => {
    return time.replace(/(AM|PM)/, ' $1');
  };

  const handleViewFares = () => {
    // Navigate to booking page with flight details
    navigate('/booking', {
      state: {
        flight,
        from,
        to,
        searchParams: {
          from,
          to,
          date: flight.date || new Date().toISOString().split('T')[0],
          passengers: 1
        }
      }
    });
  };

  const handleQuickBook = () => {
    if (onBookFlight) {
      onBookFlight(flight);
    }
    navigate('/booking', {
      state: {
        flight,
        from,
        to,
        directBooking: true
      }
    });
  };

  return (
    <div 
      className={`bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 p-6 rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 w-full max-w-4xl mx-auto mb-4 transform hover:-translate-y-1 ${
        isHovered ? 'ring-2 ring-orange-500/20' : ''
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Header with airline and deal badge */}
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center gap-3">
          <img 
            src={flight.logo} 
            alt={flight.airline} 
            className="w-10 h-10 object-contain rounded-lg border border-gray-200 dark:border-gray-700" 
          />
          <div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white">{flight.airline}</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-1">
              <Plane size={14} />
              {flight.flightNumber}
            </p>
          </div>
        </div>
        
        {flight.deal && (
          <div className="flex items-center gap-1 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 px-3 py-1 rounded-full text-sm font-medium">
            <Tag size={14} />
            {flight.deal}
          </div>
        )}
      </div>

      {/* Flight details grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        
        {/* Departure */}
        <div className="md:col-span-3">
          <div className="text-center md:text-left">
            <p className="text-2xl font-bold text-gray-900 dark:text-white">
              {formatTime(flight.departure)}
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400 flex items-center justify-center md:justify-start gap-1 mt-1">
              <MapPin size={14} />
              {from}
            </p>
            <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">
              {flight.date || 'Today'}
            </p>
          </div>
        </div>

        {/* Flight duration and path */}
        <div className="md:col-span-4">
          <div className="flex items-center justify-center">
            <div className="text-center">
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-2 flex items-center justify-center gap-1">
                <Clock size={14} />
                {flight.duration}
              </p>
              <div className="flex items-center w-full">
                <div className="w-4 h-4 rounded-full bg-orange-500"></div>
                <div className="flex-1 h-0.5 bg-orange-500 mx-2"></div>
                <div className="w-6 h-6 rounded-full bg-orange-500 flex items-center justify-center">
                  <Plane size={12} className="text-white" />
                </div>
                <div className="flex-1 h-0.5 bg-gray-300 dark:bg-gray-600 mx-2"></div>
                <div className="w-4 h-4 rounded-full bg-green-500"></div>
              </div>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                {flight.stopovers === 0 ? 'Non-stop' : `${flight.stopovers || 0} stop${flight.stopovers !== 1 ? 's' : ''}`}
              </p>
            </div>
          </div>
        </div>

        {/* Arrival */}
        <div className="md:col-span-3">
          <div className="text-center md:text-right">
            <p className="text-2xl font-bold text-gray-900 dark:text-white">
              {formatTime(flight.arrival)}
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400 flex items-center justify-center md:justify-end gap-1 mt-1">
              <MapPin size={14} />
              {to}
            </p>
            <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">
              {flight.arrivalDate || 'Same day'}
            </p>
          </div>
        </div>

        {/* Price and actions */}
        <div className="md:col-span-2">
          <div className="text-center md:text-right space-y-3">
            <div>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                ₹{formatPrice(flight.price)}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                per adult
              </p>
              {flight.originalPrice && (
                <p className="text-sm text-gray-400 dark:text-gray-500 line-through">
                  ₹{formatPrice(flight.originalPrice)}
                </p>
              )}
            </div>
            
            <div className="flex flex-col gap-2">
              <button 
                onClick={handleViewFares}
                className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg font-semibold transition-colors text-sm"
              >
                VIEW FARES
              </button>
              <button 
                onClick={handleQuickBook}
                className="border border-orange-500 text-orange-500 hover:bg-orange-50 dark:hover:bg-orange-900/20 px-4 py-2 rounded-lg font-semibold transition-colors text-sm"
              >
                QUICK BOOK
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Additional flight info */}
      {(flight.amenities || flight.cancellationType) && (
        <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
          <div className="flex flex-wrap gap-4 text-xs text-gray-500 dark:text-gray-400">
            {flight.cancellationType && (
              <span className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-2 py-1 rounded">
                {flight.cancellationType}
              </span>
            )}
            {flight.amenities?.map((amenity, index) => (
              <span key={index} className="flex items-center gap-1">
                {amenity}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}