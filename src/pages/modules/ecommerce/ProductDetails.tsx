import React, { useState } from 'react';
import { GlassCard } from '../../../components/ui/GlassCard';
import { ShoppingBag, Star, Share2, Heart, ShieldCheck, Truck, RotateCcw, Check, Plus, Minus, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export function ProductDetails() {
  const [qty, setQty] = useState(1);
  const [selectedColor, setSelectedColor] = useState('black');

  return (
    <div className="flex flex-col gap-10 max-w-7xl mx-auto pb-10 w-full">
      <div className="flex items-center text-sm text-gray-500 gap-3 font-medium bg-white/50 px-4 py-3 rounded-2xl w-fit">
        <Link to="/modules/ecommerce/homepage" className="hover:text-[#12573B]">Home</Link>
        <span className="text-gray-300">/</span>
        <Link to="/modules/ecommerce/productsfilter" className="hover:text-[#12573B]">Electronics</Link>
        <span className="text-gray-300">/</span>
        <span className="text-gray-900 font-bold">Premium Wireless Headphones</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
        <div className="flex flex-col gap-5">
          <div className="w-full aspect-square bg-[#F5F7F5] rounded-[2rem] flex items-center justify-center relative overflow-hidden group">
             <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-gradient-to-tr from-[#12573B]/5 to-transparent transition-opacity duration-500"></div>
             <ShoppingBag className="w-48 h-48 text-[#12573B]/20 group-hover:scale-110 group-hover:text-[#12573B]/40 transition-all duration-700 transform" />
             <div className="absolute top-6 left-6 flex gap-2">
               <span className="px-4 py-1.5 bg-[#12573B] text-white text-xs font-bold uppercase tracking-wider rounded-xl shadow-lg shadow-primary/20">New Arrival</span>
             </div>
             <button className="absolute top-6 right-6 p-4 bg-white rounded-2xl text-gray-400 hover:text-rose-500 hover:scale-110 shadow-lg hover:shadow-xl transition-all">
               <Heart className="w-6 h-6" />
             </button>
          </div>
          <div className="grid grid-cols-4 gap-5">
            {[1, 2, 3, 4].map(thumb => (
              <div key={thumb} className={`aspect-square bg-[#F5F7F5] rounded-[1.5rem] flex items-center justify-center cursor-pointer transition-all duration-300 ${thumb === 1 ? 'ring-4 ring-[#12573B]/20 border-2 border-[#12573B]' : 'border-2 border-transparent hover:border-[#12573B]/30'}`}>
                <ShoppingBag className={`w-10 h-10 ${thumb === 1 ? 'text-[#12573B]' : 'text-gray-300'}`} />
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col py-4">
          <div className="flex items-center gap-3 mb-4">
             <div className="flex items-center gap-1 bg-amber-50 px-3 py-1.5 rounded-xl">
                <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
                <span className="font-bold text-amber-600 text-sm">4.8</span>
             </div>
             <span className="text-sm font-semibold text-gray-400 underline decoration-gray-300 underline-offset-4 cursor-pointer hover:text-gray-600">Read 124 Reviews</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6 leading-tight tracking-tight">Premium Wireless <br/>Over-Ear Headphones</h1>
          
          <div className="text-4xl font-black text-[#12573B] mb-8">$299.00 <span className="text-lg text-gray-400 font-medium line-through ml-2">$399.00</span></div>
          
          <p className="text-gray-600 text-lg mb-10 leading-relaxed font-medium">
            Experience industry-leading noise cancellation and premium sound quality with our flagship wireless headphones. Designed for all-day comfort with up to 30 hours of battery life and active spatial audio processing.
          </p>

          <div className="flex flex-col gap-4 mb-10">
            <h3 className="font-bold text-gray-900 flex justify-between">
              Color Selection 
              <span className="text-gray-500 capitalize">{selectedColor}</span>
            </h3>
            <div className="flex gap-4">
              {[
                { id: 'obsidian black', color: 'bg-gray-900' },
                { id: 'titanium silver', color: 'bg-gray-300' },
                { id: 'midnight blue', color: 'bg-indigo-900' }
              ].map(c => (
                <button 
                  key={c.id} 
                  onClick={() => setSelectedColor(c.id)}
                  className={`w-14 h-14 rounded-2xl flex items-center justify-center ${c.color} ${selectedColor === c.id ? 'ring-4 ring-[#12573B]/30 ring-offset-4 scale-110' : 'hover:scale-105'} transition-all duration-300`}
                >
                  {selectedColor === c.id && <Check className="w-5 h-5 text-white" />}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-5 mb-12 bg-white p-2 rounded-3xl shadow-sm border border-gray-100">
            <div className="flex items-center justify-between rounded-2xl bg-gray-50 w-full sm:w-40 px-2 py-2">
              <button onClick={() => setQty(Math.max(1, qty - 1))} className="p-3 bg-white rounded-xl text-gray-900 hover:text-primary transition-colors shadow-sm"><Minus className="w-5 h-5" /></button>
              <span className="font-bold text-gray-900 text-xl w-10 text-center">{qty}</span>
              <button onClick={() => setQty(qty + 1)} className="p-3 bg-white rounded-xl text-gray-900 hover:text-primary transition-colors shadow-sm"><Plus className="w-5 h-5" /></button>
            </div>
            <Link to="/modules/ecommerce/cart" className="flex-1 bg-[#12573B] text-white py-4 px-8 rounded-2xl font-bold flex items-center justify-center text-lg shadow-lg shadow-primary/30 hover:bg-[#0C4A2B] transition-transform hover:-translate-y-1 gap-3 group">
              Add to Cart <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 py-8 border-y border-gray-100">
            <div className="flex flex-col items-center text-center gap-3">
              <div className="w-12 h-12 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600">
                 <Truck className="w-5 h-5" />
              </div>
              <div>
                <div className="font-bold text-gray-900 text-sm">Free Delivery</div>
                <div className="text-xs text-gray-500 font-medium">Orders over $50</div>
              </div>
            </div>
            <div className="flex flex-col items-center text-center gap-3">
              <div className="w-12 h-12 rounded-full bg-amber-50 flex items-center justify-center text-amber-600">
                 <RotateCcw className="w-5 h-5" />
              </div>
              <div>
                <div className="font-bold text-gray-900 text-sm">Easy Returns</div>
                <div className="text-xs text-gray-500 font-medium">30 days strictly</div>
              </div>
            </div>
            <div className="flex flex-col items-center text-center gap-3">
              <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center text-blue-600">
                 <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <div className="font-bold text-gray-900 text-sm">2 Year Warranty</div>
                <div className="text-xs text-gray-500 font-medium">Fully covered</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
