// src/components/FlightSearchForm.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import flightsData from "../constant/FlightData";
import { ArrowRightLeft, CalendarDays, User } from "lucide-react";

export default function FlightSearchForm() {
  const navigate = useNavigate();
  const [tripType, setTripType] = useState("oneway");
  const [selectedClass, setSelectedClass] = useState("Economy");
  const [formData, setFormData] = useState({
    from: "Kolkata",
    to: "Mumbai",
    departure: "",
    return: "",
    passengers: 1,
  });

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSwap = () =>
    setFormData((prev) => ({ ...prev, from: prev.to, to: prev.from }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const result = flightsData.find(
      (f) =>
        f.from.toLowerCase() === formData.from.toLowerCase() &&
        f.to.toLowerCase() === formData.to.toLowerCase()
    );

    const availableFlights = result
      ? result.flights.filter((f) => f.class.includes(selectedClass))
      : [];

    navigate("/home/results", {
      state: { flights: availableFlights, formData, tripType, travelClass: selectedClass },
    });
  };

  const cities = [...new Set(flightsData.flatMap((f) => [f.from, f.to]))];

  return (
    <div className="bg-white p-8 rounded-3xl shadow-2xl max-w-5xl mx-auto mt-10 text-gray-800 relative z-50">
      {/* Trip Type */}
      <div className="flex items-center gap-6 mb-6 justify-center">
        {["oneway", "roundtrip"].map((type) => (
          <label
            key={type}
            className={`flex items-center gap-2 cursor-pointer font-semibold transition-all ${
              tripType === type ? "text-blue-600" : "text-gray-500"
            }`}
          >
            <input
              type="radio"
              name="tripType"
              value={type}
              checked={tripType === type}
              onChange={(e) => setTripType(e.target.value)}
              className="accent-blue-600 cursor-pointer"
            />
            {type === "oneway" ? "One Way" : "Round Trip"}
          </label>
        ))}
      </div>

      {/* Search Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* From & To */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center border border-gray-200 rounded-xl p-4">
          <div>
            <label className="text-xs text-gray-500">From</label>
            <select
              name="from"
              value={formData.from}
              onChange={handleChange}
              className="w-full cursor-pointer text-lg font-semibold bg-transparent outline-none"
            >
              {cities.map((city, i) => (
                <option key={i} value={city}>
                  {city}
                </option>
              ))}
            </select>
          </div>

          <div className="flex justify-center">
            <button
              type="button"
              onClick={handleSwap}
              className="p-3 rounded-full border border-gray-300 text-blue-600 hover:bg-blue-50 transition-all cursor-pointer"
            >
              <ArrowRightLeft size={18} />
            </button>
          </div>

          <div>
            <label className="text-xs text-gray-500">To</label>
            <select
              name="to"
              value={formData.to}
              onChange={handleChange}
              className="w-full cursor-pointer text-lg font-semibold bg-transparent outline-none"
            >
              {cities.map((city, i) => (
                <option key={i} value={city}>
                  {city}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Dates */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 border border-gray-200 rounded-xl p-4">
          <div>
            <label className="text-xs text-gray-500 flex items-center gap-1">
              <CalendarDays size={14} /> Departure
            </label>
            <input
              type="date"
              name="departure"
              value={formData.departure}
              onChange={handleChange}
              required
              className="w-full text-base font-semibold bg-transparent outline-none cursor-pointer"
            />
          </div>

          {tripType === "roundtrip" && (
            <div>
              <label className="text-xs text-gray-500 flex items-center gap-1">
                <CalendarDays size={14} /> Return
              </label>
              <input
                type="date"
                name="return"
                value={formData.return}
                onChange={handleChange}
                required
                className="w-full text-base font-semibold bg-transparent outline-none cursor-pointer"
              />
            </div>
          )}
        </div>

        {/* Passengers */}
        <div className="flex flex-col border border-gray-200 rounded-xl p-4">
          <label className="text-xs text-gray-500 flex items-center gap-1">
            <User size={14} /> Passengers
          </label>
          <input
            type="number"
            min="1"
            name="passengers"
            value={formData.passengers}
            onChange={handleChange}
            className="w-full text-base font-semibold bg-transparent outline-none cursor-pointer"
          />
        </div>

        {/* Class Buttons */}
        <div className="flex justify-center gap-4 border border-gray-200 rounded-xl p-4">
          {["Economy", "Business", "First"].map((cls) => (
            <button
              key={cls}
              type="button"
              onClick={() => setSelectedClass(cls)}
              className={`px-6 py-2 rounded-3xl cursor-pointer font-semibold border transition-all duration-300 ${
                selectedClass === cls
                  ? "bg-blue-600 text-white border-blue-700"
                  : "bg-white text-blue-600 border-blue-300 hover:bg-blue-50"
              }`}
            >
              {cls}
            </button>
          ))}
        </div>

        {/* Search Button */}
        <div className="flex justify-center mt-4">
          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white px-10 py-3 rounded-md text-lg font-bold shadow-lg transition-transform duration-300 hover:-translate-y-1 cursor-pointer"
          >
            SEARCH FLIGHTS
          </button>
        </div>
      </form>
    </div>
  );
}
