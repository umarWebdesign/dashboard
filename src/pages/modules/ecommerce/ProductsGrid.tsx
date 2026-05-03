import React from "react";
import { GlassCard } from "../../../components/ui/GlassCard";
import { Star, Plus, ShoppingCart, Heart, Search } from "lucide-react";

const products = [
  {
    id: 1,
    name: "Ergonomic Chair",
    price: "$299.00",
    rating: 4.8,
    category: "Furniture",
    image:
      "https://images.unsplash.com/photo-1592078615290-033ee584e267?w=400&h=300&fit=crop",
  },
  {
    id: 2,
    name: "Mechanical Keyboard",
    price: "$149.00",
    rating: 4.9,
    category: "Electronics",
    image:
      "https://images.unsplash.com/photo-1595225476474-87563907a212?w=400&h=300&fit=crop",
  },
  {
    id: 3,
    name: "Wireless Mouse",
    price: "$79.00",
    rating: 4.6,
    category: "Electronics",
    image:
      "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=300&fit=crop",
  },
  {
    id: 4,
    name: "Standing Desk",
    price: "$499.00",
    rating: 4.7,
    category: "Furniture",
    image:
      "https://images.unsplash.com/photo-1595514535315-2a297bd8b2bd?w=400&h=300&fit=crop",
  },
  {
    id: 5,
    name: "Noise Headphones",
    price: "$249.00",
    rating: 4.5,
    category: "Electronics",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop",
  },
  {
    id: 6,
    name: "Desk Lamp",
    price: "$45.00",
    rating: 4.4,
    category: "Lighting",
    image:
      "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=400&h=300&fit=crop",
  },
];

export function ProductsGrid() {
  return (
    <div className="flex flex-col gap-6 pb-10">
      <div className="flex items-center justify-between">
        <div></div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <input
              type="text"
              placeholder="Search products..."
              className="pl-9 pr-4 py-2 border border-gray-200 bg-white rounded-xl text-sm w-64 focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
          </div>
          <button className="px-4 py-2 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary/90 shadow-sm shadow-primary/20 flex items-center gap-2">
            <Plus className="w-4 h-4" /> Add New
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((p) => (
          <GlassCard key={p.id} className="overflow-hidden flex flex-col group">
            <div className="relative h-48 bg-gray-100 overflow-hidden">
              <img
                src={p.image}
                alt={p.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <button className="absolute top-3 right-3 p-2 bg-white/80 backdrop-blur-md text-gray-600 rounded-full hover:text-rose-500 hover:bg-white transition-colors opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 duration-300 shadow-sm">
                <Heart className="w-4 h-4" />
              </button>
            </div>
            <div className="p-4 flex flex-col h-full">
              <div className="flex justify-between items-start mb-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-primary">
                  {p.category}
                </span>
                <div className="flex items-center gap-1 text-xs font-medium text-amber-500">
                  <Star className="w-3.5 h-3.5 fill-amber-500" /> {p.rating}
                </div>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2 truncate">
                {p.name}
              </h3>
              <div className="mt-auto flex items-center justify-between pt-4">
                <span className="font-bold text-lg text-gray-900">
                  {p.price}
                </span>
                <button className="p-2 border border-gray-200 bg-white text-gray-700 rounded-lg hover:bg-gray-50 hover:text-primary transition-colors hover:border-primary/20">
                  <ShoppingCart className="w-4 h-4" />
                </button>
              </div>
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
