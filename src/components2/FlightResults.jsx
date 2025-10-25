// src/pages/FlightResults.jsx
import React from "react";
import { useLocation, Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Plane, Frown } from "lucide-react";
import { airlineLogos } from "../constant/FlightData";

export default function FlightResults() {
  const location = useLocation();
  const navigate = useNavigate();
  const { flights = [], formData, tripType, travelClass } = location.state || {};

  const handleBooking = (flight) => {
    navigate("/home/booking", {
      state: { flight, formData, tripType, travelClass },
    });
  };

  const SummaryHeader = () => (
    <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 mb-8">
      <div className="flex flex-col md:flex-row justify-between items-center">
        <div className="text-center md:text-left">
          <h2 className="text-2xl font-bold text-gray-800">
            Flights from {formData?.from}{" "}
            <span className="text-blue-600">→</span> {formData?.to}
          </h2>
          <p className="text-gray-500 mt-1">
            {tripType === "roundtrip" ? "Round Trip" : "One Way"} |{" "}
            {travelClass} Class | {formData?.passengers} Passenger
            {formData?.passengers > 1 && "s"}
          </p>
        </div>
        <Link
          to="/"
          className="mt-4 md:mt-0 inline-flex items-center gap-2 text-blue-600 font-semibold hover:underline"
        >
          <ArrowLeft size={16} /> Back to Search
        </Link>
      </div>
    </div>
  );

  const NoFlightsFound = () => (
    <div className="text-center text-gray-600 bg-white p-12 rounded-xl shadow-sm border border-gray-200">
      <Frown className="mx-auto h-12 w-12 text-gray-400" />
      <h3 className="mt-4 text-xl font-semibold text-gray-800">No flights found</h3>
      <p className="mt-1 text-gray-500">
        We couldn't find any flights for this route or class. Try adjusting your
        search.
      </p>
    </div>
  );

  const FlightCard = ({ flight }) => (
    <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100 hover:shadow-lg hover:border-blue-200 transition-all">
      <div className="grid grid-cols-1 md:grid-cols-10 gap-6 items-center">
        {/* Airline Info (3 columns) */}
        <div className="md:col-span-3 flex items-center gap-4">
          <img
            src={airlineLogos[flight.airline]}
            alt={flight.airline}
            className="w-12 h-12 object-contain rounded-full bg-gray-50 p-1"
          />
          <div>
            <h3 className="text-lg font-bold text-gray-800">{flight.airline}</h3>
            <p className="text-xs text-gray-500">
              Flight No: {flight.flightNumber}
            </p>
          </div>
        </div>

        {/* Flight Path (4 columns) */}
        <div className="md:col-span-4 flex items-center gap-2">
          <div className="text-center">
            <p className="font-bold text-xl text-gray-900">{flight.departure}</p>
            <p className="text-sm text-gray-500">{formData.from}</p>
          </div>
          <div className="flex-1 flex items-center mx-2">
            <div className="w-full border-b-2 border-dotted border-gray-300 relative">
              <Plane size={20} className="absolute left-1/2 -translate-x-1/2 -top-2.5 text-blue-600" />
            </div>
          </div>
          <div className="text-center">
            <p className="font-bold text-xl text-gray-900">{flight.arrival}</p>
            <p className="text-sm text-gray-500">{formData.to}</p>
          </div>
        </div>
        
        {/* Price and CTA (3 columns) */}
        <div className="md:col-span-3 flex flex-col items-center md:items-end">
           <p className="text-sm text-gray-500 mb-1">{flight.duration}</p>
           <p className="text-3xl font-bold text-blue-600">
             ₹{flight.price.toLocaleString()}
           </p>
           <button
             onClick={() => handleBooking(flight)}
             className="mt-2 w-full md:w-auto px-6 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-all focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
           >
             Book Now
           </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen py-10 bg-gray-50">
      <div className="container mx-auto px-4">
        <SummaryHeader />
        
        {flights.length === 0 ? (
          <NoFlightsFound />
        ) : (
          <div className="grid gap-6">
            {flights.map((flight, index) => (
              <FlightCard key={index} flight={flight} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}