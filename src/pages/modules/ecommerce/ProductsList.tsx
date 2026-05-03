import React from "react";
import { motion } from "motion/react";
import { GlassCard } from "../../../components/ui/GlassCard";
import { DataTable } from "../../../components/ui/DataTable";
import { Plus, Package, Box, Filter, Download } from "lucide-react";
import { MetricCard } from "../../../components/ui/MetricCard";

const productsData = [
  {
    id: "PRD-001",
    name: "Ergonomic Chair",
    sku: "FUR-092-CH",
    category: "Furniture",
    price: "$299.00",
    stock: 142,
    status: "Active",
  },
  {
    id: "PRD-002",
    name: "Mechanical Keyboard",
    sku: "TEC-113-KB",
    category: "Electronics",
    price: "$149.00",
    stock: 45,
    status: "Active",
  },
  {
    id: "PRD-003",
    name: "Wireless Mouse",
    sku: "TEC-114-MS",
    category: "Electronics",
    price: "$79.00",
    stock: 12,
    status: "Low Stock",
  },
  {
    id: "PRD-004",
    name: "Standing Desk",
    sku: "FUR-093-DS",
    category: "Furniture",
    price: "$499.00",
    stock: 0,
    status: "Out of Stock",
  },
  {
    id: "PRD-005",
    name: "Noise Cancelling Headphones",
    sku: "TEC-115-HP",
    category: "Electronics",
    price: "$249.00",
    stock: 89,
    status: "Active",
  },
  {
    id: "PRD-006",
    name: "Desk Lamp",
    sku: "FUR-094-DL",
    category: "Lighting",
    price: "$45.00",
    stock: 210,
    status: "Active",
  },
  {
    id: "PRD-007",
    name: "Monitor Stand",
    sku: "ACC-021-MS",
    category: "Accessories",
    price: "$35.00",
    stock: 54,
    status: "Active",
  },
  {
    id: "PRD-008",
    name: "USB-C Hub",
    sku: "TEC-116-HB",
    category: "Electronics",
    price: "$59.00",
    stock: 8,
    status: "Low Stock",
  },
];

const columns = [
  { key: "name", header: "Product Name" },
  {
    key: "sku",
    header: "SKU",
    render: (item: any) => (
      <span className="text-xs font-mono text-gray-500 bg-gray-100 px-2 py-1 rounded">
        {item.sku}
      </span>
    ),
  },
  { key: "category", header: "Category" },
  { key: "price", header: "Price" },
  { key: "stock", header: "Stock", sortable: true },
  {
    key: "status",
    header: "Status",
    render: (item: any) => (
      <span
        className={`px-2.5 py-1 rounded-full text-xs font-medium ${
          item.status === "Active"
            ? "bg-emerald-100 text-emerald-700"
            : item.status === "Low Stock"
              ? "bg-amber-100 text-amber-700"
              : "bg-rose-100 text-rose-700"
        }`}
      >
        {item.status}
      </span>
    ),
  },
];

export function ProductsList() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div className="flex bg-white/50 p-1 rounded-xl border border-black/5">
          <button className="px-4 py-1.5 text-sm font-medium bg-white shadow-sm border border-black/5 rounded-lg text-gray-900">
            All Products
          </button>
          <button className="px-4 py-1.5 text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors">
            Active
          </button>
          <button className="px-4 py-1.5 text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors">
            Drafts
          </button>
          <button className="px-4 py-1.5 text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors">
            Archived
          </button>
        </div>

        <div className="flex items-center gap-3">
          <button className="px-4 py-2 border border-gray-200 bg-white/60 text-gray-700 rounded-xl text-sm font-medium hover:bg-white transition-colors flex items-center gap-2">
            <Download className="w-4 h-4" /> Export
          </button>
          <button className="px-4 py-2 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary/90 shadow-sm shadow-primary/20 transition-all flex items-center gap-2">
            <Plus className="w-4 h-4" /> Add Product
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-2">
        <GlassCard className="p-5 flex items-center gap-4">
          <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
            <Package className="w-6 h-6" />
          </div>
          <div></div>
        </GlassCard>
        <GlassCard className="p-5 flex items-center gap-4">
          <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl">
            <Box className="w-6 h-6" />
          </div>
          <div></div>
        </GlassCard>
        <GlassCard className="p-5 flex items-center gap-4">
          <div className="p-3 bg-rose-50 text-rose-600 rounded-xl">
            <Filter className="w-6 h-6" />
          </div>
          <div></div>
        </GlassCard>
      </div>

      <DataTable title="Inventory" columns={columns} data={productsData} />
    </div>
  );
}
