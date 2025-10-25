// src/pages/ConfirmationPage.jsx
import React, { useEffect } from "react";
import { useLocation, Link } from "react-router-dom";
import { CheckCircle, Plane, User, Calendar, Tag } from "lucide-react";
import { airlineLogos } from "../constant/FlightData";

export default function ConfirmationPage() {
  const location = useLocation();
  const { flight, passengerDetails, formData, tripType, travelClass } =
    location.state || {};

  // This hook saves the confirmed booking to the browser's local storage.
  // It's the key to making the "Booked Flights" page work.
  useEffect(() => {
    if (flight && passengerDetails) {
      const bookingId = `BKNG-${Date.now()}`;
      const newBooking = {
        bookingId,
        bookingDate: new Date().toISOString(),
        flight,
        formData,
        passengerDetails,
        tripType,
        travelClass,
      };

      const existingBookings =
        JSON.parse(localStorage.getItem("bookedFlights")) || [];
      
      // Prevent duplicate saving on page refresh
      const isAlreadyBooked = existingBookings.some(b => 
        b.flight.flightNumber === newBooking.flight.flightNumber && 
        b.passengerDetails.email === newBooking.passengerDetails.email
      );

      if (!isAlreadyBooked) {
        localStorage.setItem(
          "bookedFlights",
          JSON.stringify([...existingBookings, newBooking])
        );
      }
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [flight, passengerDetails]); // Dependency array to prevent re-running without cause

  if (!flight || !passengerDetails) {
    return (
      <div className="min-h-screen flex flex-col justify-center items-center bg-gray-100 p-4">
        <h2 className="text-xl font-bold">Booking data not found.</h2>
        <Link to="/" className="mt-4 text-blue-600 hover:underline">
          Go back to search
        </Link>
      </div>
    );
  }
  
  const bookingId = `BKNG-${Date.now()}`; // For display purposes

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gray-100 py-12 px-4">
      <div className="bg-white p-8 rounded-2xl shadow-xl text-center max-w-2xl w-full">
        {/* Header */}
        <CheckCircle className="text-green-500 w-20 h-20 mx-auto" />
        <h1 className="text-3xl font-bold text-gray-800 mt-4">Booking Confirmed!</h1>
        <p className="text-gray-600 mt-2">
          Thank you, <b>{passengerDetails.name}</b>. Your e-ticket has been sent to{" "}
          <b>{passengerDetails.email}</b>.
        </p>

        {/* Booking Details Card */}
        <div className="bg-gray-50 border border-gray-200 rounded-xl mt-8 text-left p-6">
          <div className="flex justify-between items-center pb-4 border-b border-dashed">
             <div className="flex items-center gap-3">
                <img src={airlineLogos[flight.airline]} alt={flight.airline} className="w-10 h-10"/>
                <span className="font-bold text-lg">{flight.airline}</span>
             </div>
             <div className="text-right">
                <p className="font-semibold text-gray-500 text-sm">Total Price</p>
                <p className="font-bold text-xl text-blue-600">₹{flight.price.toLocaleString()}</p>
             </div>
          </div>

          {/* Flight Path */}
          <div className="flex items-center justify-between gap-2 my-6">
            <div className="text-left">
              <p className="font-bold text-2xl text-gray-900">{flight.departure}</p>
              <p className="text-md text-gray-500">{formData.from}</p>
            </div>
            <div className="flex-1 flex items-center mx-2">
              <div className="w-full border-b-2 border-dotted border-gray-300 relative">
                <Plane size={20} className="absolute left-1/2 -translate-x-1/2 -top-2.5 text-blue-600" />
              </div>
            </div>
            <div className="text-right">
              <p className="font-bold text-2xl text-gray-900">{flight.arrival}</p>
              <p className="text-md text-gray-500">{formData.to}</p>
            </div>
          </div>

          {/* Passenger & Booking Info */}
           <ul className="text-sm text-gray-700 space-y-3 pt-4 border-t border-dashed">
              <li className="flex justify-between items-center">
                <span className="font-semibold flex items-center gap-2 text-gray-500"><User size={16}/> Passenger:</span>
                <span className="font-bold">{passengerDetails.name}</span>
              </li>
              <li className="flex justify-between items-center">
                <span className="font-semibold flex items-center gap-2 text-gray-500"><Calendar size={16}/> Date:</span>
                <span className="font-bold">{new Date().toLocaleDateString()}</span>
              </li>
              <li className="flex justify-between items-center">
                <span className="font-semibold flex items-center gap-2 text-gray-500"><Tag size={16}/> Booking ID:</span>
                <span className="font-mono text-xs bg-gray-200 px-2 py-1 rounded">{bookingId}</span>
              </li>
           </ul>
        </div>

        {/* Action Buttons */}
        <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
          <Link
            to="/home/book-flights"
            className="w-full bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-all"
          >
            View My Bookings
          </Link>
          <Link
            to="/home"
            className="w-full bg-gray-200 text-gray-800 px-6 py-3 rounded-lg font-semibold hover:bg-gray-300 transition-all"
          >
            Book Another Flight
          </Link>
        </div>
      </div>
    </div>
  );
}