import React from "react";
import { GlassCard } from "../../../components/ui/GlassCard";
import { DataTable } from "../../../components/ui/DataTable";
import { ShoppingCart, Plus, Search, Filter } from "lucide-react";

const mockData = [
  {
    id: 1,
    item: "Invoice #INV-2023-001",
    date: "Oct 12, 2023",
    status: "Paid",
  },
  { id: 2, item: "Refund #REF-089", date: "Oct 14, 2023", status: "Processed" },
  { id: 3, item: "Payment #PAY-554", date: "Oct 15, 2023", status: "Pending" },
];

const columns = [
  { key: "item", header: "Item" },
  { key: "date", header: "Date" },
  { key: "status", header: "Status" },
];

export function Payments() {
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

      <DataTable title="Payments List" columns={columns} data={mockData} />
    </div>
  );
}
