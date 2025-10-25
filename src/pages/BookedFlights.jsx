// src/pages/BookedFlights.jsx
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Plane, User, Calendar, AlertTriangle, Trash2 } from "lucide-react";
import { airlineLogos } from "../constant/FlightData";

export default function BookedFlights() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    // Load bookings from localStorage when the component mounts
    const storedBookings = JSON.parse(localStorage.getItem("bookedFlights")) || [];
    setBookings(storedBookings);
  }, []);

  const handleCancelFlight = (bookingId) => {
    // Find the booking to be cancelled
    const bookingToCancel = bookings.find(b => b.bookingId === bookingId);
    if (!bookingToCancel) return;

    // Add it to the cancelled flights list in localStorage
    const cancelledFlights = JSON.parse(localStorage.getItem("cancelledFlights")) || [];
    localStorage.setItem("cancelledFlights", JSON.stringify([...cancelledFlights, bookingToCancel]));
    
    // Remove it from the booked flights list
    const updatedBookings = bookings.filter((booking) => booking.bookingId !== bookingId);
    localStorage.setItem("bookedFlights", JSON.stringify(updatedBookings));
    
    // Update the state to re-render the component
    setBookings(updatedBookings);
  };

  const BookingCard = ({ booking }) => (
    <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-all">
      <div className="flex justify-between items-start">
        <div>
          <div className="flex items-center gap-4">
            <img src={airlineLogos[booking.flight.airline]} alt={booking.flight.airline} className="w-12 h-12" />
            <div>
              <h3 className="text-xl font-bold text-gray-800">{booking.flight.airline}</h3>
              <p className="text-sm text-gray-500">{booking.formData.from} → {booking.formData.to}</p>
            </div>
          </div>
          <div className="mt-4 flex items-center gap-2 text-gray-600">
            <Calendar size={16} />
            <span>Booked on: {new Date(booking.bookingDate).toLocaleDateString()}</span>
          </div>
          <div className="mt-2 flex items-center gap-2 text-gray-600">
            <User size={16} />
            <span>Passenger: {booking.passengerDetails.name}</span>
          </div>
        </div>
        <div className="text-right">
          <p className="text-2xl font-bold text-blue-600">₹{booking.flight.price.toLocaleString()}</p>
          <p className="text-xs text-gray-500">Booking ID: {booking.bookingId}</p>
        </div>
      </div>
      <div className="border-t border-dashed my-4" />
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-4 text-sm">
          <div className="font-semibold">{booking.flight.departure}</div>
          <Plane size={18} className="text-blue-500"/>
          <div className="font-semibold">{booking.flight.arrival}</div>
          <div className="text-gray-500">({booking.flight.duration})</div>
        </div>
        <button 
          onClick={() => handleCancelFlight(booking.bookingId)}
          className="flex items-center gap-2 px-4 py-2 bg-red-100 text-red-700 rounded-lg font-semibold hover:bg-red-200 transition-all"
        >
          <Trash2 size={16} />
          Cancel Flight
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 py-10">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="flex justify-between items-center mb-6">
            <h1 className="text-3xl font-bold text-gray-800">My Booked Flights</h1>
            <Link to="/home/cancel-flights" className="font-semibold text-blue-600 hover:underline">View Cancelled Flights</Link>
        </div>
        
        {bookings.length === 0 ? (
          <div className="text-center bg-white p-12 rounded-xl shadow">
            <h3 className="text-xl font-semibold text-gray-800">No Booked Flights</h3>
            <p className="text-gray-500 mt-2">You haven't booked any flights yet. Start searching now!</p>
            <Link to="/home" className="mt-4 inline-block px-6 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700">
              Find Flights
            </Link>
          </div>
        ) : (
          <div className="grid gap-6">
            {bookings.map((booking) => (
              <BookingCard key={booking.bookingId} booking={booking} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}