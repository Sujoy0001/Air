import React, { useState } from 'react';
import { FaEnvelope, FaLock } from 'react-icons/fa';
import heroBg from '../assets/images/bg-img.jpg';
import { Link, useNavigate } from 'react-router-dom';
import FlightSearchForm from '../components2/FlightSearchForm';

export default function Index() {

  return (
    <div className="min-h-screen relative">
      <div className="w-full h-1/2 md:h-80 relative bg-blue-900">
         <img
            src={heroBg}
            alt="Background"
            className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-b from-blue-900/60 via-blue-800/50 to-black/70"></div>
      </div>

      <div className="w-full bg-white min-h-1/2"></div>

      <div className="absolute top-32 md:top-20 left-1/2 transform -translate-x-1/2 z-30 w-full px-6">
        <FlightSearchForm />
      </div>
        
    </div>
  );
}
