// src/pages/CancelledFlights.jsx
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Plane, User, Calendar, Frown } from "lucide-react";
import { airlineLogos } from "../constant/FlightData";

export default function CancelledFlights() {
  const [cancelled, setCancelled] = useState([]);

  useEffect(() => {
    const storedCancelled = JSON.parse(localStorage.getItem("cancelledFlights")) || [];
    setCancelled(storedCancelled);
  }, []);

  const CancelledCard = ({ booking }) => (
    <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100 relative overflow-hidden opacity-70">
       <div className="absolute -top-8 -left-8 bg-red-500 text-white text-xs font-bold uppercase tracking-wider px-10 py-1.5 transform -rotate-45">
          Cancelled
       </div>
      <div className="flex justify-between items-start ml-8">
        <div>
          <div className="flex items-center gap-4">
            <img src={airlineLogos[booking.flight.airline]} alt={booking.flight.airline} className="w-12 h-12" />
            <div>
              <h3 className="text-xl font-bold text-gray-500">{booking.flight.airline}</h3>
              <p className="text-sm text-gray-500">{booking.formData.from} → {booking.formData.to}</p>
            </div>
          </div>
          <div className="mt-4 flex items-center gap-2 text-gray-500 text-sm">
            <User size={16} />
            <span>Passenger: {booking.passengerDetails.name}</span>
          </div>
        </div>
        <div className="text-right">
          <p className="text-2xl font-bold text-gray-400 line-through">₹{booking.flight.price.toLocaleString()}</p>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 py-10">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="flex justify-between items-center mb-6">
            <h1 className="text-3xl font-bold text-gray-800">Cancelled Flights</h1>
            <Link to="/home/book-flights" className="font-semibold text-blue-600 hover:underline">View Booked Flights</Link>
        </div>
        
        {cancelled.length === 0 ? (
          <div className="text-center bg-white p-12 rounded-xl shadow">
            <Frown className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="text-xl font-semibold text-gray-800 mt-4">No Cancelled Flights</h3>
            <p className="text-gray-500 mt-2">You have not cancelled any flights.</p>
          </div>
        ) : (
          <div className="grid gap-6">
            {cancelled.map((booking) => (
              <CancelledCard key={booking.bookingId} booking={booking} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}