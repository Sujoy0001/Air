import React from 'react';
import '../index.css';

export default function Footer() {
  return (
    <footer className="bg-(--bg-color) text-(--text-color) p-4">
        <div className="max-w-7xl mx-auto px-6 text-center text-(--text-color)">
          <p>&copy; {new Date().getFullYear()} AirLinK. All rights reserved.</p>
        </div>
    </footer>
  );
}


