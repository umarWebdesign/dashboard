import React from "react";
import { GlassCard } from "../../../components/ui/GlassCard";
import { DataTable } from "../../../components/ui/DataTable";
import { ShoppingCart, Plus, Search, Filter } from "lucide-react";

const mockData = [
  {
    id: 1,
    name: "Wireless Headphones",
    category: "Electronics",
    price: "$99.99",
    stock: 45,
  },
  {
    id: 2,
    name: "Ergonomic Chair",
    category: "Office",
    price: "$199.00",
    stock: 12,
  },
  {
    id: 3,
    name: "Mechanical Keyboard",
    category: "Electronics",
    price: "$129.50",
    stock: 8,
  },
];

const columns = [
  { key: "name", header: "Product Name" },
  { key: "category", header: "Category" },
  { key: "price", header: "Price" },
  { key: "stock", header: "Stock" },
];

export function Categories() {
  return (
    <div className="flex flex-col gap-6 w-full h-full pb-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div></div>
        <div className="flex items-center gap-3">
          <button className="px-4 py-2 border border-gray-200 bg-white/60 text-gray-700 rounded-xl text-sm font-medium hover:bg-white transition-colors flex items-center gap-2">
            <Filter className="w-4 h-4" /> Filter
          </button>
          <button className="px-4 py-2 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary/90 shadow-sm flex items-center gap-2">
            <Plus className="w-4 h-4" /> Create New
          </button>
        </div>
      </div>

      <DataTable title="Categories List" columns={columns} data={mockData} />
    </div>
  );
}
