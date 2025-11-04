// src/components/CardInfo.jsx

import React from 'react';
import Evolution from './Evolution';
import TypeEffect from './TypeEffect';
import Logo from './Logo';

function CardInfo() {
  return (
    // Ini adalah 'card' nya
    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg mt-4">
      
      <h3 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">
        Detail Info
      </h3>
      
      {/* Beri jarak antar komponen di dalamnya */}
      <div className="space-y-4">
        <Evolution />
        <TypeEffect />
        {/* Mengirim props text yang berbeda */}
        <Logo text="Logo Card" /> 
      </div>

    </div>
  );
}

export default CardInfo;