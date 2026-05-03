import React from "react";
import { GlassCard } from "../../../components/ui/GlassCard";
import {
  Mail,
  Phone,
  MapPin,
  Calendar,
  ShoppingBag,
  Star,
  MoreVertical,
  CreditCard,
  Clock,
  ChevronLeft,
} from "lucide-react";
import { Link } from "react-router-dom";

export function CustomerProfile() {
  return (
    <div className="flex flex-col gap-6 max-w-5xl pb-10">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link
            to="/modules/ecommerce/customers"
            className="p-2 border border-gray-200 bg-white shadow-sm rounded-xl text-gray-500 hover:text-gray-900 transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </Link>
          
        </div>
        <div className="flex items-center gap-3">
          <button className="px-4 py-2 border border-gray-200 bg-white/60 text-gray-700 rounded-xl text-sm font-medium hover:bg-white transition-colors">
            Reset Password
          </button>
          <button className="px-4 py-2 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary/90 shadow-sm shadow-primary/20">
            Edit Customer
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-1 flex flex-col gap-6">
          <GlassCard className="p-6 text-center flex flex-col items-center">
            <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-primary to-secondary p-1 mb-4">
              <div className="w-full h-full rounded-full border-2 border-white overflow-hidden bg-white flex items-center justify-center">
                <span className="text-2xl font-bold text-primary">EW</span>
              </div>
            </div>
            <h2 className="text-xl font-bold text-gray-900">Emma Watson</h2>
            <p className="text-sm text-gray-500 mb-4">VIP Customer</p>

            <div className="flex items-center justify-center gap-2 mb-6 text-amber-500 text-sm font-medium">
              <Star className="w-4 h-4 fill-amber-500" />
              <Star className="w-4 h-4 fill-amber-500" />
              <Star className="w-4 h-4 fill-amber-500" />
              <Star className="w-4 h-4 fill-amber-500" />
              <Star className="w-4 h-4 fill-amber-500" />
            </div>

            <div className="w-full flex justify-between border-t border-gray-100 pt-6">
              <div className="text-center">
                <p className="text-xl font-bold text-gray-900">12</p>
                <p className="text-xs text-gray-500 font-medium tracking-wide">
                  ORDERS
                </p>
              </div>
              <div className="text-center">
                <p className="text-xl font-bold text-gray-900">$3.2k</p>
                <p className="text-xs text-gray-500 font-medium tracking-wide">
                  LTV
                </p>
              </div>
              <div className="text-center">
                <p className="text-xl font-bold text-gray-900">4</p>
                <p className="text-xs text-gray-500 font-medium tracking-wide">
                  RETURNS
                </p>
              </div>
            </div>
          </GlassCard>

          <GlassCard className="p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Contact Info</h3>
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <Mail className="w-4 h-4 text-gray-400" />
                <span>emma.w@example.com</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <Phone className="w-4 h-4 text-gray-400" />
                <span>+1 (555) 987-6543</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <MapPin className="w-4 h-4 text-gray-400" />
                <span>Seattle, WA 98101</span>
              </div>
            </div>
          </GlassCard>
        </div>

        <div className="md:col-span-2 flex flex-col gap-6">
          <div className="grid grid-cols-2 gap-4">
            <GlassCard className="p-5 flex items-center gap-4">
              <div className="p-3 bg-primary/10 text-primary rounded-xl shrink-0">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div></div>
            </GlassCard>
            <GlassCard className="p-5 flex items-center gap-4">
              <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl shrink-0">
                <CreditCard className="w-5 h-5" />
              </div>
              <div></div>
            </GlassCard>
          </div>

          <GlassCard className="p-6">
            <h3 className="font-semibold text-gray-900 mb-4 border-b border-gray-100 pb-2">
              Recent Orders
            </h3>
            <div className="flex flex-col gap-0 divide-y divide-gray-50">
              {[
                {
                  id: "ORD-7392",
                  date: "Oct 12, 2023",
                  amount: "$749.55",
                  status: "Processing",
                  items: 3,
                },
                {
                  id: "ORD-7104",
                  date: "Sep 28, 2023",
                  amount: "$124.00",
                  status: "Delivered",
                  items: 1,
                },
                {
                  id: "ORD-6899",
                  date: "Sep 10, 2023",
                  amount: "$340.50",
                  status: "Delivered",
                  items: 2,
                },
              ].map((order, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between py-3"
                >
                  <div className="flex items-center gap-4">
                    <div className="p-2 bg-gray-50 rounded-lg">
                      <ShoppingBag className="w-4 h-4 text-gray-500" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900 text-sm">
                        {order.id} •{" "}
                        <span className="text-gray-500 font-normal">
                          {order.items} items
                        </span>
                      </p>
                      <p className="text-xs text-gray-500 mt-0.5">
                        {order.date}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="font-medium text-gray-900">
                      {order.amount}
                    </span>
                    <span
                      className={`px-2.5 py-1 rounded-full text-[10px] font-medium uppercase tracking-wider ${
                        order.status === "Processing"
                          ? "bg-blue-100 text-blue-700"
                          : "bg-emerald-100 text-emerald-700"
                      }`}
                    >
                      {order.status}
                    </span>
                    <button className="text-gray-400 hover:text-gray-900 ml-2">
                      <MoreVertical className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full mt-4 py-2 border border-gray-200 text-gray-600 rounded-xl text-sm font-medium hover:bg-gray-50 transition-colors">
              View All Orders
            </button>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
