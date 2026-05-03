import React from 'react';
import { GlassCard } from '../../../components/ui/GlassCard';
import { Lock, CreditCard, ShoppingBag, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Checkout() {
  const items = [
    { id: 1, name: 'Premium Wireless Headphones', price: 299, qty: 1 },
    { id: 2, name: 'Ergonomic Office Chair', price: 450, qty: 2 },
  ];

  const subtotal = items.reduce((acc, curr) => acc + (curr.price * curr.qty), 0);
  const tax = subtotal * 0.08;
  const total = subtotal + tax;

  return (
    <div className="flex flex-col gap-10 max-w-6xl mx-auto pb-10 w-full relative">
      <div className="text-center mb-4">
        <h2 className="text-4xl font-bold text-gray-900 tracking-tight">Secure Checkout</h2>
        <div className="flex items-center justify-center gap-2 text-emerald-600 font-bold mt-4 bg-emerald-50 w-fit mx-auto px-4 py-2 rounded-full text-sm">
           <Lock className="w-4 h-4" /> 256-Bit SSL Encrypted
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 xl:gap-16">
        <div className="flex flex-col gap-8 order-2 lg:order-1">
          {/* Contact Info */}
          <GlassCard className="p-8 border-transparent shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 rounded-full bg-gray-900 text-white flex items-center justify-center font-bold text-sm">1</div>
              <h3 className="font-bold text-xl text-gray-900">Contact Information</h3>
            </div>
            <div className="flex flex-col gap-5">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Email Address</label>
                <input type="email" placeholder="you@example.com" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#12573B]/20 focus:border-[#12573B] transition-colors font-medium" />
              </div>
              <div className="flex items-center gap-2">
                <input type="checkbox" id="news" className="rounded text-[#12573B] focus:ring-[#12573B]/30 w-4 h-4" />
                <label htmlFor="news" className="text-sm font-medium text-gray-600">Email me with news and offers</label>
              </div>
            </div>
          </GlassCard>

          {/* Shipping */}
          <GlassCard className="p-8 border-transparent shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 rounded-full bg-gray-900 text-white flex items-center justify-center font-bold text-sm">2</div>
              <h3 className="font-bold text-xl text-gray-900">Shipping Details</h3>
            </div>
            <div className="grid grid-cols-2 gap-5">
              <div className="col-span-2 sm:col-span-1">
                <label className="block text-sm font-bold text-gray-700 mb-2">First Name</label>
                <input type="text" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:border-[#12573B] font-medium" />
              </div>
              <div className="col-span-2 sm:col-span-1">
                <label className="block text-sm font-bold text-gray-700 mb-2">Last Name</label>
                <input type="text" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:border-[#12573B] font-medium" />
              </div>
              <div className="col-span-2">
                <label className="block text-sm font-bold text-gray-700 mb-2">Address</label>
                <input type="text" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:border-[#12573B] font-medium" />
              </div>
              <div className="col-span-2 sm:col-span-1">
                <label className="block text-sm font-bold text-gray-700 mb-2">City</label>
                <input type="text" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:border-[#12573B] font-medium" />
              </div>
              <div className="col-span-2 sm:col-span-1">
                <label className="block text-sm font-bold text-gray-700 mb-2">ZIP Code</label>
                <input type="text" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:border-[#12573B] font-medium" />
              </div>
            </div>
          </GlassCard>

          {/* Payment */}
          <GlassCard className="p-8 border-transparent shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 rounded-full bg-gray-900 text-white flex items-center justify-center font-bold text-sm">3</div>
              <h3 className="font-bold text-xl text-gray-900">Payment Information</h3>
            </div>
            
            <div className="flex flex-col gap-4">
               <div className="border border-[#12573B] bg-primary/5 rounded-2xl p-4 flex items-center justify-between cursor-pointer">
                 <div className="flex items-center gap-3">
                   <div className="w-5 h-5 rounded-full border-4 border-[#12573B] bg-white"></div>
                   <span className="font-bold text-gray-900">Credit Card</span>
                 </div>
                 <div className="flex gap-1 text-gray-500">
                    <CreditCard className="w-6 h-6" />
                 </div>
               </div>
               
               <div className="grid grid-cols-2 gap-5 mt-2">
                 <div className="col-span-2 relative">
                   <label className="block text-sm font-bold text-gray-700 mb-2">Card Number</label>
                   <input type="text" placeholder="0000 0000 0000 0000" className="w-full px-4 py-3 pl-10 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:border-[#12573B] font-mono" />
                   <CreditCard className="w-4 h-4 text-gray-400 absolute left-4 top-10" />
                 </div>
                 <div className="col-span-2 sm:col-span-1">
                   <label className="block text-sm font-bold text-gray-700 mb-2">Expiry Date</label>
                   <input type="text" placeholder="MM/YY" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:border-[#12573B] font-mono" />
                 </div>
                 <div className="col-span-2 sm:col-span-1">
                   <label className="block text-sm font-bold text-gray-700 mb-2">CVC</label>
                   <input type="text" placeholder="123" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:border-[#12573B] font-mono" />
                 </div>
               </div>
            </div>
            
            <button className="w-full py-4 mt-8 bg-[#12573B] text-white rounded-2xl font-bold flex items-center justify-center text-lg gap-2 hover:bg-[#0C4A2B] shadow-lg shadow-primary/30 transition-all">
              Pay ${total.toFixed(2)} Now
            </button>
          </GlassCard>
        </div>

        <div className="order-1 lg:order-2">
          <GlassCard className="p-8 sticky top-24 border-transparent shadow-md bg-white">
            <h3 className="font-bold text-2xl text-gray-900 border-b border-gray-100 pb-4 mb-6">Your Order</h3>
            
            <div className="flex flex-col gap-6 mb-6">
              {items.map(item => (
                <div key={item.id} className="flex gap-4">
                  <div className="w-20 h-20 bg-[#F5F7F5] rounded-xl flex items-center justify-center relative shrink-0">
                    <ShoppingBag className="w-8 h-8 text-[#12573B]/30" />
                    <div className="absolute -top-2 -right-2 w-6 h-6 bg-gray-900 text-white rounded-full flex items-center justify-center text-xs font-bold ring-2 ring-white">
                      {item.qty}
                    </div>
                  </div>
                  <div className="flex flex-col flex-1 py-1">
                    <h4 className="font-bold text-gray-900 leading-tight">{item.name}</h4>
                    <span className="text-xs font-bold text-gray-400 mt-1 uppercase">Qty: {item.qty}</span>
                    <span className="font-black text-gray-900 mt-auto">${(item.price * item.qty).toFixed(2)}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-3 py-6 border-y border-gray-100 text-[15px]">
              <div className="flex justify-between text-gray-500 font-medium"><span>Subtotal</span> <span className="font-bold text-gray-900">${subtotal.toFixed(2)}</span></div>
              <div className="flex justify-between text-gray-500 font-medium"><span>Tax</span> <span className="font-bold text-gray-900">${tax.toFixed(2)}</span></div>
              <div className="flex justify-between text-gray-500 font-medium"><span>Shipping</span> <span className="font-bold text-[#12573B]">Free</span></div>
            </div>

            <div className="flex items-center justify-between mt-6">
              <span className="font-bold text-gray-900 text-2xl">Total</span>
              <span className="font-black text-4xl text-gray-900">${total.toFixed(2)}</span>
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
