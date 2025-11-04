// src/components/Header.jsx

import React from 'react';
import Logo from './Logo';
import Generations from './Generations';

function Header() {
  return (
    // Navbar yang menempel di atas, dengan bayangan
    <header className="bg-blue-700 text-white shadow-lg sticky top-0 z-50">
      <nav className="container mx-auto flex justify-between items-center p-4">
        
        {/* Mengirim props 'text' ke Logo */}
        <Logo text="Aplikasi React" />
        <Generations />

      </nav>
    </header>
  );
}

export default Header;