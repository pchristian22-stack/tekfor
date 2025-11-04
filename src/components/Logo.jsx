// src/components/Logo.jsx

import React from 'react';

// 'text' akan diterima dari props
function Logo({ text = "Logo" }) {
  return (
    <div className="font-extrabold text-2xl text-yellow-400 tracking-wider">
      {text}
    </div>
  );
}

export default Logo;