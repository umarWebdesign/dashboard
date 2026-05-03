import React from 'react';
import { GlassCard } from '../../../components/ui/GlassCard';
import { Search, Filter, ShoppingBag, Star, LayoutGrid, List, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

export function ProductsFilter() {
  return (
    <div className="flex flex-col md:flex-row gap-8 w-full max-w-7xl mx-auto pb-10">
      {/* Sidebar Filters */}
      <div className="w-full md:w-72 shrink-0 flex flex-col gap-6">
        <div>
          
          <div className="relative mb-6">
            <input type="text" placeholder="Search anything..." className="w-full pl-11 pr-4 py-3.5 border-none bg-white shadow-sm rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-shadow" />
            <Search className="w-5 h-5 text-gray-400 absolute left-4 top-3.5" />
          </div>
        </div>

        <div className="flex flex-col gap-5">
          <GlassCard className="p-6 border-transparent shadow-sm">
            <h3 className="font-bold text-gray-900 mb-4 tracking-tight flex items-center justify-between">
              Categories
              <span className="text-[10px] text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">12</span>
            </h3>
            <div className="flex flex-col gap-3 text-sm">
              {['All Products', 'Electronics', 'Fashion & Apparel', 'Home & Living', 'Sports & Outdoors', 'Books'].map((cat, i) => (
                <label key={cat} className="flex items-center gap-3 cursor-pointer group">
                  <div className={`w-5 h-5 rounded-[6px] border flex items-center justify-center transition-colors ${i === 1 ? 'bg-primary border-primary' : 'bg-white border-gray-200 group-hover:border-primary'}`}>
                     {i === 1 && <div className="w-2 h-2 bg-white rounded-sm"></div>}
                  </div>
                  <span className={`transition-colors ${i === 1 ? 'font-bold text-gray-900' : 'text-gray-600 group-hover:text-gray-900'}`}>{cat}</span>
                </label>
              ))}
            </div>
          </GlassCard>

          <GlassCard className="p-6 border-transparent shadow-sm">
            <h3 className="font-bold text-gray-900 mb-6 tracking-tight">Price Range</h3>
            <div className="flex flex-col gap-5">
               <div className="relative w-full h-2 bg-gray-100 rounded-full">
                 <div className="absolute left-[20%] right-[30%] h-full bg-primary rounded-full"></div>
                 <div className="absolute left-[20%] -top-1.5 w-5 h-5 bg-white border-2 border-primary rounded-full shadow-sm"></div>
                 <div className="absolute right-[30%] -top-1.5 w-5 h-5 bg-white border-2 border-primary rounded-full shadow-sm"></div>
               </div>
               <div className="flex items-center justify-between gap-3">
                 <div className="relative w-full">
                   <span className="absolute left-3 top-2 text-gray-400">$</span>
                   <input type="text" className="w-full py-2 pl-6 pr-3 border border-gray-200 rounded-xl text-sm font-semibold text-gray-900 bg-white" defaultValue="50" />
                 </div>
                 <span className="text-gray-300">-</span>
                 <div className="relative w-full">
                   <span className="absolute left-3 top-2 text-gray-400">$</span>
                   <input type="text" className="w-full py-2 pl-6 pr-3 border border-gray-200 rounded-xl text-sm font-semibold text-gray-900 bg-white" defaultValue="850" />
                 </div>
               </div>
            </div>
          </GlassCard>
        </div>
      </div>

      {/* Main Grid */}
      <div className="w-full flex flex-col gap-6">
        <GlassCard className="p-4 border-transparent shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
           <div className="flex items-center gap-2 text-sm text-gray-500 font-medium px-2">
             <span className="text-gray-900 font-bold">124</span> products found
           </div>
           <div className="flex items-center gap-3">
             <div className="flex items-center gap-2 bg-white border border-gray-100 rounded-xl overflow-hidden px-1 py-1">
               <button className="px-3 py-1.5 bg-gray-100 rounded-lg text-gray-900 shadow-sm flex items-center gap-2 text-sm font-semibold"><LayoutGrid className="w-4 h-4" /> Grid</button>
               <button className="px-3 py-1.5 rounded-lg text-gray-400 hover:text-gray-900 hover:bg-gray-50 transition-colors flex items-center gap-2 text-sm font-medium"><List className="w-4 h-4" /> List</button>
             </div>
             <select className="bg-white border text-gray-700 text-sm font-semibold py-2.5 px-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 appearance-none pr-10 relative shadow-sm border-transparent" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' fill=\'none\' viewBox=\'0 0 24 24\' stroke-width=\'1.5\' stroke=\'currentColor\'%3E%3Cpath stroke-linecap=\'round\' stroke-linejoin=\'round\' d=\'m19.5 8.25-7.5 7.5-7.5-7.5\' /%3E%3C/svg%3E")', backgroundRepeat: 'no-repeat', backgroundPosition: 'right 1rem center', backgroundSize: '1em' }}>
               <option>Most Popular</option>
               <option>Price (Low to High)</option>
               <option>Price (High to Low)</option>
               <option>Newest Arrivals</option>
             </select>
           </div>
        </GlassCard>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array(9).fill(null).map((_, i) => (
            <Link to="/modules/ecommerce/productdetails" key={i}>
              <GlassCard className="p-4 flex flex-col group cursor-pointer hover:shadow-2xl hover:shadow-primary/5 transition-all duration-500 h-full border-transparent hover:border-primary/10">
                <div className="w-full aspect-square bg-[#F5F7F5] rounded-2xl mb-5 flex items-center justify-center relative overflow-hidden group-hover:bg-[#EAECEB] transition-colors">
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-gradient-to-t from-black/5 to-transparent transition-opacity duration-500"></div>
                  <ShoppingBag className="w-16 h-16 text-gray-300 group-hover:text-[#115E38] transition-colors duration-500 group-hover:scale-110 transform" />
                  {i % 4 === 0 && <span className="absolute top-3 left-3 px-3 py-1 bg-rose-500 text-white text-[10px] font-bold uppercase tracking-wider rounded-lg z-10 shadow-lg shadow-rose-500/20">—20% Sale</span>}
                  {i === 2 && <span className="absolute top-3 left-3 px-3 py-1 bg-[#12573B] text-white text-[10px] font-bold uppercase tracking-wider rounded-lg z-10 shadow-lg shadow-primary/20 flex items-center gap-1"><Sparkles className="w-3 h-3" /> New</span>}
                </div>
                <div className="flex flex-col gap-2 px-1">
                  <span className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">Electronics</span>
                  <h3 className="font-bold text-gray-900 text-lg leading-snug group-hover:text-primary transition-colors">Premium Edition Product {i+1}</h3>
                  <div className="flex items-center justify-between mt-1">
                    <div className="font-black text-xl text-gray-900">${99 + (i * 35)}.00</div>
                    <div className="flex items-center gap-1.5 text-sm bg-gray-50 px-2.5 py-1 rounded-lg">
                      <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                      <span className="font-bold text-gray-700">4.{8-i%3}</span>
                    </div>
                  </div>
                </div>
              </GlassCard>
            </Link>
          ))}
        </div>
        
        {/* Pagination placeholder */}
        <div className="flex justify-center mt-8">
           <div className="flex items-center gap-2 bg-white px-2 py-2 rounded-2xl shadow-sm">
             <button className="w-10 h-10 rounded-xl flex items-center justify-center text-gray-400 hover:bg-gray-50 transition-colors">{'<'}</button>
             <button className="w-10 h-10 rounded-xl bg-[#12573B] text-white font-bold shadow-lg shadow-primary/20">1</button>
             <button className="w-10 h-10 rounded-xl font-bold text-gray-600 hover:bg-gray-50 transition-colors">2</button>
             <button className="w-10 h-10 rounded-xl font-bold text-gray-600 hover:bg-gray-50 transition-colors">3</button>
             <button className="w-10 h-10 rounded-xl flex items-center justify-center text-gray-400 hover:bg-gray-50 transition-colors">{'>'}</button>
           </div>
        </div>
      </div>
    </div>
  );
}
