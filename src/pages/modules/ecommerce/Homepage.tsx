import React from "react";
import { GlassCard } from "../../../components/ui/GlassCard";
import { ShoppingBag, Star, ChevronRight, TrendingUp, Sparkles, ArrowRight } from "lucide-react";
import { Link } from 'react-router-dom';

export function Homepage() {
  return (
    <div className="flex flex-col gap-10 max-w-7xl mx-auto pb-10 w-full">
      {/* Hero Banner */}
      <div className="w-full bg-[#0C4A2B] rounded-[2rem] p-10 sm:p-16 text-white flex flex-col items-start gap-6 relative overflow-hidden h-[400px] justify-center">
        {/* Abstract Background Elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#22C55E]/20 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#115E38] rounded-full blur-[60px] translate-y-1/2 -translate-x-1/4 pointer-events-none"></div>
        
        {/* Geometric pattern */}
        <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>

        <span className="px-4 py-1.5 bg-white/10 rounded-full text-xs font-bold uppercase tracking-widest backdrop-blur-md border border-white/20 flex items-center gap-2 z-10 w-fit">
          <Sparkles className="w-4 h-4 text-accent" /> New Arrival
        </span>
        
        <h1 className="text-5xl sm:text-6xl max-w-2xl leading-[1.1] tracking-tight relative z-10 font-bold">
          Spring Collection <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-emerald-200">is finally here.</span>
        </h1>
        
        <p className="text-white/80 max-w-lg text-lg relative z-10 font-medium">
          Discover the newest trends in our top categories. Shop with up to 40% off the entire store right now.
        </p>
        
        <Link to="/modules/ecommerce/productsfilter" className="bg-white text-[#0C4A2B] px-8 py-4 rounded-full font-bold hover:bg-gray-100 transition-all shadow-[0_0_40px_rgba(34,197,94,0.3)] relative z-10 mt-4 flex items-center gap-2 group">
          Shop Collection <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>

      <div className="flex items-center justify-between px-2">
        
        <Link to="/modules/ecommerce/productsfilter" className="text-sm font-bold text-primary hover:text-primary/80 flex items-center gap-1 transition-colors px-4 py-2 rounded-full hover:bg-primary/5">
          Explore All <ChevronRight className="w-4 h-4" />
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          {
            id: 1,
            name: "Premium Wireless Headphones",
            price: "$299",
            rating: 4.8,
            reviews: 124,
            category: "Electronics",
            tag: "Bestseller"
          },
          {
            id: 2,
            name: "Minimalist Desk Lamp",
            price: "$89",
            rating: 4.5,
            reviews: 89,
            category: "Home",
          },
          {
            id: 3,
            name: "Ergonomic Office Chair",
            price: "$450",
            rating: 4.9,
            reviews: 342,
            category: "Furniture",
            tag: "Sale"
          },
          {
            id: 4,
            name: "Mechanical Keyboard",
            price: "$150",
            rating: 4.7,
            reviews: 210,
            category: "Electronics",
          },
        ].map((product, i) => (
          <Link to="/modules/ecommerce/productdetails" key={product.id}>
            <GlassCard
              className="p-4 flex flex-col group cursor-pointer hover:shadow-2xl hover:shadow-primary/5 transition-all duration-500 h-full border-transparent hover:border-primary/10"
              delay={i * 0.1}
            >
              <div className="w-full aspect-square bg-[#F5F7F5] rounded-2xl mb-5 flex items-center justify-center group-hover:bg-[#EAECEB] transition-colors relative overflow-hidden">
                {product.tag && (
                   <div className={`absolute top-3 left-3 px-3 py-1 text-[10px] font-bold uppercase tracking-wider rounded-lg z-10 ${
                     product.tag === 'Sale' ? 'bg-rose-500 text-white' : 'bg-primary text-white'
                   }`}>
                     {product.tag}
                   </div>
                )}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-gradient-to-t from-black/5 to-transparent transition-opacity duration-500"></div>
                <ShoppingBag className="w-16 h-16 text-gray-300 group-hover:text-[#115E38] transition-colors duration-500 group-hover:scale-110 transform" />
              </div>
              
              <div className="flex flex-col gap-2 px-1">
                <span className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">
                  {product.category}
                </span>
                <h3 className="font-bold text-gray-900 text-lg leading-snug group-hover:text-primary transition-colors">
                  {product.name}
                </h3>
                
                <div className="flex items-center justify-between mt-1">
                   <div className="font-black text-xl text-gray-900">
                     {product.price}
                   </div>
                   <div className="flex items-center gap-1.5 text-sm bg-amber-50 px-2.5 py-1 rounded-lg">
                     <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                     <span className="font-bold text-amber-600">
                       {product.rating}
                     </span>
                   </div>
                </div>
              </div>
            </GlassCard>
          </Link>
        ))}
      </div>
    </div>
  );
}
