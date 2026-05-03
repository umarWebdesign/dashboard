import React from "react";
import { GlassCard } from "../../../components/ui/GlassCard";
import { DataTable } from "../../../components/ui/DataTable";
import { ShoppingCart, Plus, Search, Filter } from "lucide-react";

const mockData = [
  {
    id: 1,
    orderId: "#ORD-001",
    customer: "John Doe",
    total: "$129.99",
    status: "Shipped",
  },
  {
    id: 2,
    orderId: "#ORD-002",
    customer: "Jane Smith",
    total: "$45.00",
    status: "Processing",
  },
  {
    id: 3,
    orderId: "#ORD-003",
    customer: "Sam Johnson",
    total: "$340.50",
    status: "Delivered",
  },
];

const columns = [
  { key: "orderId", header: "Order ID" },
  { key: "customer", header: "Customer" },
  { key: "total", header: "Total" },
  { key: "status", header: "Status" },
];

export function Orders() {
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

      <DataTable title="Orders List" columns={columns} data={mockData} />
    </div>
  );
}
