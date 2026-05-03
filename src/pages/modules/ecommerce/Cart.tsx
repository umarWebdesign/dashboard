import React from 'react';
import { GlassCard } from '../../../components/ui/GlassCard';
import { ShoppingBag, Trash2, Plus, Minus, ArrowRight, ShieldCheck, Tag } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Cart() {
  const items = [
    { id: 1, name: 'Premium Wireless Headphones', price: 299, qty: 1, category: 'Electronics', color: 'Obsidian Black' },
    { id: 2, name: 'Ergonomic Office Chair', price: 450, qty: 2, category: 'Furniture', color: 'Titanium Silver' },
  ];

  const subtotal = items.reduce((acc, curr) => acc + (curr.price * curr.qty), 0);
  const tax = subtotal * 0.08;
  const total = subtotal + tax;

  return (
    <div className="flex flex-col gap-10 w-full max-w-6xl mx-auto pb-10">
      <div>
        <h2 className="text-4xl font-bold text-gray-900 tracking-tight">Shopping Cart</h2>
        <p className="text-gray-500 font-medium mt-2">You have <span className="text-gray-900 font-bold">{items.length} items</span> in your cart.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
        <div className="lg:col-span-2 flex flex-col gap-6">
          <GlassCard className="p-2 sm:p-4 overflow-hidden border-transparent shadow-sm">
            {items.map((item, idx) => (
              <div key={item.id} className={`p-4 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 ${idx !== items.length - 1 ? 'border-b border-gray-100' : ''}`}>
                <div className="flex items-center gap-6">
                  <div className="w-28 h-28 bg-[#F5F7F5] rounded-2xl flex items-center justify-center border-2 border-transparent hover:border-[#12573B]/10 transition-colors shrink-0">
                     <ShoppingBag className="w-12 h-12 text-[#12573B]/30" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] font-bold text-[#12573B] uppercase tracking-widest bg-primary/10 px-2 py-1 rounded w-fit mb-2">{item.category}</span>
                    <h3 className="font-bold text-gray-900 text-lg leading-snug">{item.name}</h3>
                    <p className="text-sm font-medium text-gray-500 mt-1">Color: {item.color}</p>
                    <p className="font-black text-xl text-gray-900 mt-2">${item.price.toFixed(2)}</p>
                  </div>
                </div>
                
                <div className="flex items-center justify-between w-full sm:w-auto gap-8 sm:gap-6 mt-4 sm:mt-0">
                  <div className="flex items-center gap-1 p-1 bg-gray-50 rounded-xl border border-gray-100">
                     <button className="p-2 bg-white rounded-lg hover:text-[#12573B] shadow-sm transition-colors text-gray-900"><Minus className="w-4 h-4" /></button>
                     <span className="w-10 text-center text-lg font-bold text-gray-900">{item.qty}</span>
                     <button className="p-2 bg-white rounded-lg hover:text-[#12573B] shadow-sm transition-colors text-gray-900"><Plus className="w-4 h-4" /></button>
                  </div>
                  <div className="font-black text-2xl text-gray-900 w-28 text-right hidden sm:block">
                    ${(item.price * item.qty).toFixed(2)}
                  </div>
                  <button className="p-3 bg-red-50 text-red-500 hover:bg-red-500 hover:text-white rounded-xl transition-colors">
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))}
          </GlassCard>
        </div>

        <GlassCard className="p-8 flex flex-col gap-6 lg:sticky lg:top-24 border-transparent shadow-md bg-white">
          <h3 className="font-bold text-2xl text-gray-900 pb-4 border-b border-gray-100 tracking-tight">Order Summary</h3>
          
          <div className="relative">
             <input type="text" placeholder="Promo code..." className="w-full bg-gray-50 border border-gray-100 rounded-xl py-3.5 pl-10 pr-24 text-sm font-medium focus:outline-none focus:border-[#12573B]/30" />
             <Tag className="w-4 h-4 absolute left-4 top-4 text-gray-400" />
             <button className="absolute right-2 top-2 bg-gray-900 text-white px-4 py-1.5 rounded-lg text-xs font-bold hover:bg-gray-800 transition-colors">Apply</button>
          </div>

          <div className="flex flex-col gap-4 text-[15px] mt-2">
            <div className="flex items-center justify-between text-gray-500 font-medium">
              <span>Subtotal</span>
              <span className="font-bold text-gray-900">${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex items-center justify-between text-gray-500 font-medium">
              <span>Estimated Tax (8%)</span>
              <span className="font-bold text-gray-900">${tax.toFixed(2)}</span>
            </div>
            <div className="flex items-center justify-between text-gray-500 font-medium">
              <span>Shipping Delivery</span>
              <span className="font-bold text-[#12573B]">Free</span>
            </div>
          </div>
          
          <div className="border-t border-gray-100 pt-6 flex items-center justify-between mt-2">
            <span className="font-bold text-gray-900 text-xl tracking-tight">Total Area</span>
            <span className="font-black text-4xl text-gray-900 tracking-tighter">${total.toFixed(2)}</span>
          </div>

          <Link to="/modules/ecommerce/checkout" className="w-full py-4 bg-[#12573B] text-white rounded-2xl font-bold flex items-center justify-center text-lg gap-3 hover:bg-[#0C4A2B] shadow-lg shadow-primary/30 transition-all mt-4 group hover:-translate-y-1">
            Proceed to Checkout <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
          </Link>

          <div className="flex items-center justify-center gap-2 text-sm text-gray-500 font-bold mt-2 bg-emerald-50 py-3 rounded-xl">
            <ShieldCheck className="w-5 h-5 text-emerald-500" />
            <span className="text-emerald-800">Bank-Grade Encrypted Checkout</span>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
