// src/pages/BookingPage.jsx
import React, { useState } from "react";
import { useLocation, Link, useNavigate } from "react-router-dom";
import { ArrowLeft, User, Mail, Phone, Plane, AlertCircle } from "lucide-react";
import { airlineLogos } from "../constant/FlightData";

export default function BookingPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { flight, formData, tripType, travelClass } = location.state || {};

  const [passengerDetails, setPassengerDetails] = useState({
    name: "",
    email: "",
    phone: "",
  });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    // Clear error when user starts typing
    if (error) setError("");
    setPassengerDetails({ ...passengerDetails, [e.target.name]: e.target.value });
  };

  const handleConfirmBooking = (e) => {
    e.preventDefault();
    if (!passengerDetails.name || !passengerDetails.email || !passengerDetails.phone) {
      // Use an inline error message instead of alert
      setError("Please fill all passenger details. All fields are required.");
      return;
    }

    // Normally, this data would be sent to backend API here
    navigate("/home/confirmation", {
      state: { flight, formData, passengerDetails, tripType, travelClass },
    });
  };

  if (!flight) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-600">
        No booking data found. Go back and select a flight.
      </div>
    );
  }

  // Component for the "Booking Summary" sidebar
  const BookingSummary = () => (
    <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
      <h2 className="text-xl font-bold text-gray-800 mb-4">Booking Summary</h2>
      
      {/* Flight Info */}
      <div className="flex items-center gap-4">
        <img
          src={airlineLogos[flight.airline]}
          alt={flight.airline}
          className="w-12 h-12 object-contain rounded-full bg-gray-50 p-1"
        />
        <div>
          <h3 className="text-lg font-bold text-gray-800">{flight.airline}</h3>
          <p className="text-xs text-gray-500">Flight No: {flight.flightNumber}</p>
        </div>
      </div>

      <div className="my-6 border-t border-dashed" />

      {/* Flight Path */}
      <div className="flex items-center justify-between gap-2">
        <div className="text-left">
          <p className="font-bold text-lg text-gray-900">{flight.departure}</p>
          <p className="text-sm text-gray-500">{formData.from}</p>
        </div>
        <div className="flex-1 flex items-center mx-2">
           <div className="w-full border-b-2 border-dotted border-gray-300 relative">
             <Plane size={20} className="absolute left-1/2 -translate-x-1/2 -top-2.5 text-blue-600" />
           </div>
        </div>
        <div className="text-right">
          <p className="font-bold text-lg text-gray-900">{flight.arrival}</p>
          <p className="text-sm text-gray-500">{formData.to}</p>
        </div>
      </div>

      {/* Details List */}
      <ul className="text-sm text-gray-600 space-y-2 mt-6">
        <li className="flex justify-between">
          <span>Duration:</span>
          <span className="font-medium text-gray-800">{flight.duration}</span>
        </li>
        <li className="flex justify-between">
          <span>Class:</span>
          <span className="font-medium text-gray-800">{travelClass}</span>
        </li>
        <li className="flex justify-between">
          <span>Passengers:</span>
          <span className="font-medium text-gray-800">{formData.passengers}</span>
        </li>
      </ul>

      <div className="my-6 border-t" />

      {/* Total Price */}
      <div className="flex justify-between items-center">
        <span className="text-lg font-semibold text-gray-800">Total Price:</span>
        <span className="text-3xl font-bold text-blue-600">
          ₹{flight.price.toLocaleString()}
        </span>
      </div>
    </div>
  );

  // Component for the "Passenger Form"
  const PassengerForm = () => (
    <div className="bg-white p-6 md:p-8 rounded-xl shadow-lg border border-gray-100">
      <form onSubmit={handleConfirmBooking} className="space-y-5">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Passenger Information</h2>
        
        {/* Full Name */}
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">Full Name</label>
          <div className="relative">
            <User size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              name="name"
              value={passengerDetails.name}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg p-3 pl-10 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Enter full name"
            />
          </div>
        </div>

        {/* Email */}
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">Email Address</label>
          <div className="relative">
            <Mail size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="email"
              name="email"
              value={passengerDetails.email}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg p-3 pl-10 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="example@email.com"
            />
          </div>
        </div>

        {/* Phone */}
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">Phone Number</label>
          <div className="relative">
            <Phone size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="tel"
              name="phone"
              value={passengerDetails.phone}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg p-3 pl-10 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Enter phone number"
            />
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="flex items-center gap-3 text-red-700 bg-red-100 p-3 rounded-lg text-sm">
            <AlertCircle size={20} />
            <span>{error}</span>
          </div>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-bold text-lg mt-4 transition-all focus:outline-none focus:ring-4 focus:ring-blue-300"
        >
          Confirm Booking
        </button>
      </form>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 py-10">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Header section with Back button */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-gray-800">Confirm Your Booking</h1>
          <Link
            to="/results" // Updated to go back to results, assuming that's the flow
            className="inline-flex items-center gap-2 text-blue-600 font-semibold hover:underline"
          >
            <ArrowLeft size={16} /> Back to Flights
          </Link>
        </div>

        {/* Main layout: 2-column on desktop, 1-column on mobile */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          
          {/* Main content: Form (takes 3 columns) */}
          <div className="lg:col-span-3">
            <PassengerForm />
          </div>

          {/* Sidebar: Summary (takes 2 columns) */}
          <div className="lg:col-span-2">
             {/* Sticky position for desktop */}
            <div className="sticky top-10">
              <BookingSummary />
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}