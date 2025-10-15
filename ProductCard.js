import React from 'react';

export default function ProductCard({product}) {
  return (
    <div className="bg-white shadow-md rounded-lg p-4">
      <img src={product.img} alt={product.name} className="w-full h-48 object-cover rounded-md mb-4"/>
      <h2 className="text-xl font-semibold">{product.name}</h2>
      <p className="text-gray-600 mb-2">{product.desc}</p>
      <p className="font-bold text-lg">${product.price}</p>
      <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">Buy Now</button>
    </div>
  );
}