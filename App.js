import React from 'react';
import ProductCard from './components/ProductCard';

const products = [
  {
    name: 'RIA Leather Tote Bag',
    price: 7999,
    img: '/images/ria-bag.jpg',
    desc: 'Elegant handcrafted leather tote bag for daily use. Spacious, lightweight, and perfect for professionals.'
  },
  {
    name: 'STRATHBERRY Crossbody Bag',
    price: 6499,
    img: '/images/strathberry.jpg',
    desc: 'Premium Italian leather crossbody bag featuring the signature Fas Amaris metal trim. Perfect for minimalists.'
  },
  {
    name: 'Classic Brown Wallet',
    price: 2499,
    img: '/images/wallet.jpg',
    desc: 'Hand-stitched full-grain leather wallet with RFID protection and 10 card slots.'
  },
  {
    name: 'Black Messenger Bag',
    price: 8499,
    img: '/images/messenger.jpg',
    desc: 'Premium buffalo leather laptop messenger with padded compartments and adjustable strap.'
  },
  {
    name: 'Leather Belt (Tan Finish)',
    price: 1499,
    img: '/images/belt.jpg',
    desc: 'Elegant, aniline-dyed leather belt with matte metal buckle.'
  },
  {
    name: 'Card Holder Mini Wallet',
    price: 999,
    img: '/images/cardholder.jpg',
    desc: 'Compact leather card case for business or travel - small, sleek, and durable.'
  }
];

function App() {
  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <header className="mb-8">
        <h1 className="text-4xl font-bold">FAS AMARIS Luxury Leather Store</h1>
        <p className="mt-2 text-gray-700">Exporting quality handcrafted leather worldwide.</p>
      </header>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {products.map((p, i) => <ProductCard key={i} product={p} />)}
      </div>
    </div>
  );
}

export default App;