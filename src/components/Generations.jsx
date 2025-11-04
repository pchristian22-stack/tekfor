// src/components/Generations.jsx

import React from 'react';
// 1. IMPORT ANAK-ANAKNYA
import Gen1 from './Gen1';
import Gen2 from './Gen2';


function Generations() {
  return (
    // 2. TAMPILKAN MEREKA
    <div className="flex items-center gap-2"> 
      <Gen1 />
      <Gen2 />

    </div>
  );
}

export default Generations;