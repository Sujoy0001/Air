import React from 'react';
import heroBg from '/ge.png'; 
import Header from '../components/Header';
import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <div className="min-h-screen flex flex-col">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
      </div>
      
      <Header />

      <div className="z-20 px-18 h-[80vh] flex gap-8 items-center justify-center">
        <div className="p-0 w-1/2"></div>
        <div className="p-0 w-1/2 text-end">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 text-black">
            Your Ticket to Explore the World
          </h1>
          <p className="text-lg md:text-xl ml-18 leading-relaxed mb-8 text-gray-800">
            Discover the world at your fingertips. Our flight booking service 
            opens doors to global destinations, making travel dreams a reality 
            with convenience and ease.
          </p>
          <Link to="/home" className="px-8 py-3 bg-blue-500 cursor-pointer hover:bg-blue-600 text-white font-semibold rounded-lg shadow-lg transition-all duration-300 transform hover:-translate-y-1">
            Start Your Journey
          </Link>
        </div>
      </div>
    </div>
  );
}
