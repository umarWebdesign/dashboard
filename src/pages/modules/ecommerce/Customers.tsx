import React from "react";
import { GlassCard } from "../../../components/ui/GlassCard";
import { DataTable } from "../../../components/ui/DataTable";
import {
  Users,
  Filter,
  Download,
  MoreHorizontal,
  UserPlus,
} from "lucide-react";

const customersData = [
  {
    id: "CUS-1029",
    name: "Eleanor Pena",
    email: "eleanor@example.com",
    orders: 12,
    spent: "$1,240.00",
    status: "Active",
    joined: "Oct 2022",
  },
  {
    id: "CUS-1030",
    name: "Albert Flores",
    email: "albert@example.com",
    orders: 3,
    spent: "$340.50",
    status: "Inactive",
    joined: "Jan 2023",
  },
  {
    id: "CUS-1031",
    name: "Wade Warren",
    email: "wade@example.com",
    orders: 24,
    spent: "$4,500.00",
    status: "Active",
    joined: "Mar 2022",
  },
  {
    id: "CUS-1032",
    name: "Jane Cooper",
    email: "jane@example.com",
    orders: 1,
    spent: "$45.00",
    status: "Active",
    joined: "Oct 2023",
  },
  {
    id: "CUS-1033",
    name: "Esther Howard",
    email: "esther@example.com",
    orders: 8,
    spent: "$890.20",
    status: "Active",
    joined: "Aug 2023",
  },
];

const columns = [
  {
    key: "name",
    header: "Customer",
    render: (item: any) => (
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-primary/20 to-primary/10 text-primary flex items-center justify-center font-bold text-xs">
          {item.name
            .split(" ")
            .map((n: string) => n[0])
            .join("")}
        </div>
        <div className="flex flex-col">
          <span className="font-medium">{item.name}</span>
          <span className="text-xs text-gray-500">{item.email}</span>
        </div>
      </div>
    ),
  },
  { key: "orders", header: "Total Orders", sortable: true },
  { key: "spent", header: "Total Spent", sortable: true },
  { key: "joined", header: "Joined" },
  {
    key: "status",
    header: "Status",
    render: (item: any) => (
      <span
        className={`px-2.5 py-1 rounded-full text-xs font-medium ${
          item.status === "Active"
            ? "bg-emerald-100 text-emerald-700"
            : "bg-gray-100 text-gray-600"
        }`}
      >
        {item.status}
      </span>
    ),
  },
  {
    key: "actions",
    header: "",
    render: () => (
      <div className="flex justify-end">
        <button className="p-1.5 text-gray-400 hover:text-gray-900 rounded-lg">
          <MoreHorizontal className="w-4 h-4" />
        </button>
      </div>
    ),
  },
];

export function Customers() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div></div>
        <div className="flex items-center gap-3">
          <button className="px-4 py-2 border border-gray-200 bg-white/60 text-gray-700 rounded-xl text-sm font-medium hover:bg-white transition-colors flex items-center gap-2">
            <Download className="w-4 h-4" /> Export
          </button>
          <button className="px-4 py-2 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary/90 shadow-sm shadow-primary/20 flex items-center gap-2">
            <UserPlus className="w-4 h-4" /> Add Customer
          </button>
        </div>
      </div>

      <GlassCard className="p-1 border border-black/5 flex items-center justify-between">
        <div className="flex gap-1">
          <button className="px-4 py-2 text-sm font-medium bg-white shadow-sm rounded-lg text-gray-900">
            All Customers
          </button>
          <button className="px-4 py-2 text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors">
            Active
          </button>
          <button className="px-4 py-2 text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors">
            New
          </button>
          <button className="px-4 py-2 text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors">
            VIP
          </button>
        </div>
        <div className="px-3">
          <div className="relative">
            <input
              type="text"
              placeholder="Search customers..."
              className="pl-9 pr-4 py-2 border border-gray-200 bg-white rounded-xl text-sm w-64 focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
            <Users className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
          </div>
        </div>
      </GlassCard>

      <DataTable
        title="Customer Directory"
        columns={columns}
        data={customersData}
      />
    </div>
  );
}
