// src/components/Home.jsx

import React from 'react';
import Search from './Search';
import CardInfo from './CardInfo';

function Home() {
  return (
    // Pusatkan konten di tengah, beri padding
    <div className="container mx-auto p-4 max-w-3xl">
      
      <h1 className="text-4xl font-bold text-center my-8">
        Selamat Datang
      </h1>
      
      <Search />
      <CardInfo />

    </div>
  );
}

export default Home;