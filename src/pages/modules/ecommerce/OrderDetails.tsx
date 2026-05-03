import React from "react";
import { GlassCard } from "../../../components/ui/GlassCard";
import {
  Package,
  Truck,
  CreditCard,
  ChevronLeft,
  Printer,
  MapPin,
  ReceiptText,
} from "lucide-react";
import { Link } from "react-router-dom";

export function OrderDetails() {
  return (
    <div className="flex flex-col gap-6 pb-10 max-w-5xl">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link
            to="/modules/ecommerce/orders"
            className="p-2 border border-gray-200 bg-white shadow-sm rounded-xl text-gray-500 hover:text-gray-900 transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </Link>
          <div>
            <div className="flex items-center gap-3">
              
              <span className="bg-emerald-100 text-emerald-700 px-2.5 py-1 rounded-full text-xs font-medium">
                Paid
              </span>
              <span className="bg-blue-100 text-blue-700 px-2.5 py-1 rounded-full text-xs font-medium">
                Processing
              </span>
            </div>
            <p className="text-sm text-gray-500 mt-1">
              October 14, 2023 at 3:42 PM via Stripe
            </p>
          </div>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-white border border-gray-200 text-gray-700 rounded-xl text-sm font-medium hover:bg-gray-50 flex items-center gap-2">
            <Printer className="w-4 h-4" /> Print Invoice
          </button>
          <button className="px-4 py-2 bg-gray-900 text-white rounded-xl text-sm font-medium hover:bg-gray-800 shadow-sm transition-colors flex items-center gap-2">
            <Package className="w-4 h-4" /> Fulfill Order
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 flex flex-col gap-6">
          <GlassCard className="p-6">
            <h3 className="font-semibold text-gray-900 flex items-center gap-2 mb-4 border-b border-gray-100 pb-4">
              <Package className="w-4 h-4 text-primary" /> Order Items
            </h3>
            <div className="flex flex-col gap-4">
              {/* Item 1 */}
              <div className="flex gap-4">
                <div className="w-16 h-16 bg-gray-100 rounded-xl overflow-hidden shrink-0">
                  <img
                    src="https://images.unsplash.com/photo-1592078615290-033ee584e267?w=100&h=100&fit=crop"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1">
                  <h4 className="font-medium text-gray-900">
                    Ergonomic Office Chair
                  </h4>
                  <p className="text-xs text-gray-500">Color: Midnight Black</p>
                  <p className="text-xs text-gray-500 mt-1 font-mono text-[10px]">
                    SKU: FUR-092-CH
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-medium text-gray-900">$299.00</p>
                  <p className="text-sm text-gray-500">Qty: 2</p>
                  <p className="font-semibold text-gray-900 mt-1">$598.00</p>
                </div>
              </div>

              {/* Item 2 */}
              <div className="flex gap-4 border-t border-gray-50 pt-4">
                <div className="w-16 h-16 bg-gray-100 rounded-xl overflow-hidden shrink-0">
                  <img
                    src="https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=100&h=100&fit=crop"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1">
                  <h4 className="font-medium text-gray-900">
                    Premium Wireless Mouse
                  </h4>
                  <p className="text-xs text-gray-500">Color: Silver</p>
                  <p className="text-xs text-gray-500 mt-1 font-mono text-[10px]">
                    SKU: TEC-114-MS
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-medium text-gray-900">$79.00</p>
                  <p className="text-sm text-gray-500">Qty: 1</p>
                  <p className="font-semibold text-gray-900 mt-1">$79.00</p>
                </div>
              </div>
            </div>

            <div className="border-t border-gray-100 mt-6 pt-4 flex flex-col gap-2">
              <div className="flex justify-between text-sm text-gray-500">
                <p>Subtotal</p>
                <p>$677.00</p>
              </div>
              <div className="flex justify-between text-sm text-gray-500">
                <p>Shipping</p>
                <p>$15.00</p>
              </div>
              <div className="flex justify-between text-sm text-gray-500">
                <p>Tax (8.5%)</p>
                <p>$57.55</p>
              </div>
              <div className="flex justify-between font-bold text-lg text-gray-900 border-t border-gray-50 mt-2 pt-2">
                <p>Total</p>
                <p>$749.55</p>
              </div>
            </div>
          </GlassCard>
        </div>

        <div className="flex flex-col gap-6">
          <GlassCard className="p-6">
            <h3 className="font-semibold text-gray-900 flex items-center gap-2 mb-4 border-b border-gray-100 pb-4">
              <ReceiptText className="w-4 h-4 text-primary" /> Customer Info
            </h3>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-sm">
                JS
              </div>
              <div>
                <p className="font-medium text-gray-900">John Smith</p>
                <p className="text-xs text-gray-500">john.smith@example.com</p>
              </div>
            </div>
            <p className="text-sm text-gray-600 mb-1">+1 (555) 123-4567</p>
            <p className="text-sm text-gray-600">Customer since: Jan 2022</p>
          </GlassCard>

          <GlassCard className="p-6">
            <h3 className="font-semibold text-gray-900 flex items-center gap-2 mb-4 border-b border-gray-100 pb-4">
              <MapPin className="w-4 h-4 text-primary" /> Shipping Address
            </h3>
            <p className="text-sm text-gray-700 leading-relaxed mb-4">
              John Smith
              <br />
              1234 Silicon Avenue
              <br />
              Suite 400
              <br />
              San Francisco, CA 94107
              <br />
              United States
            </p>
            <h3 className="font-semibold text-gray-900 flex items-center gap-2 mb-2 border-b border-gray-100 pb-2">
              <Truck className="w-4 h-4 text-emerald-500" /> Carrier
            </h3>
            <p className="text-sm text-gray-700">FedEx Express (2-Day)</p>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
