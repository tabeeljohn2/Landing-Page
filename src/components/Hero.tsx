import React, { useState } from 'react';
import { Play, ShoppingCart, Info } from 'lucide-react';
import { Modal } from './Modal';

export const Hero: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
        <div className="absolute inset-0 bg-black/20" />
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse delay-1000" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <div className="inline-flex items-center bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
                <span className="text-emerald-400 text-sm font-medium">New Launch</span>
                <span className="mx-2 w-1 h-1 bg-white/60 rounded-full" />
                <span className="text-white/80 text-sm">25% Off Limited Time</span>
              </div>

              <h1 className="text-5xl lg:text-7xl font-bold text-white mb-6 leading-tight">
                Audio
                <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                  Pro
                </span>
                <br />
                X1 Pro
              </h1>

              <p className="text-xl text-gray-300 mb-8 max-w-lg">
                Experience studio-quality sound with industry-leading noise cancellation. 
                Crafted for the discerning audiophile.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold py-4 px-8 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center justify-center space-x-2">
                  <ShoppingCart className="w-5 h-5" />
                  <span>Order Now - $299</span>
                </button>
                <button 
                  onClick={() => setIsModalOpen(true)}
                  className="bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white font-semibold py-4 px-8 rounded-xl transition-all duration-300 transform hover:scale-105 border border-white/20 flex items-center justify-center space-x-2"
                >
                  <Info className="w-5 h-5" />
                  <span>Learn More</span>
                </button>
              </div>

              <div className="flex items-center space-x-8 text-sm text-gray-300">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full" />
                  <span>In Stock</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span>⭐ 4.9/5</span>
                  <span>(2,847 reviews)</span>
                </div>
                <div>
                  <span>Free Shipping</span>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="relative z-10 transform hover:scale-105 transition-transform duration-700">
                <img
                  src="https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="AudioPro X1 Pro Headphones"
                  className="w-full max-w-lg mx-auto rounded-2xl shadow-2xl"
                />
                <div className="absolute -top-4 -right-4 bg-gradient-to-r from-orange-500 to-red-500 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">
                  25% OFF
                </div>
              </div>

              <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2">
                <button className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm rounded-full p-4 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110 group">
                  <Play className="w-6 h-6 text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform duration-300" />
                </button>
                <p className="text-white text-sm mt-2 text-center">Watch Demo</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
};