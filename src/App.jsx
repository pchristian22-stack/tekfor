// src/App.jsx

import React from 'react';
import Header from './components/Header';
import Home from './components/Home';
import Footer from './components/Footer';
import './App.css'; // Pastikan file ini mengimpor @tailwind

function App() {
  return (
    // Tambahkan background netral di sini
    <div className="flex flex-col min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-200">
      
      <Header />

      <main className="flex-grow">
        <Home />
      </main>
      
      <Footer />

    </div>
  );
}

export default App;