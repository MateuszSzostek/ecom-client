import React from "react";
import { ShoppingCart, ChevronDown, Search } from "lucide-react";
import Image from "next/image";

export default function WebStoreLayout() {
  return (
    <div className="font-sans bg-gray-50 min-h-screen">
      {/* Top Navigation (small banner placeholder) */}
      <div className="w-full bg-gradient-to-r from-emerald-500 to-green-500 text-white px-4 py-2 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Image
            width={100}
            height={100}
            src="/logo.svg"
            alt="Logo"
            className="h-6 w-6"
          />
          <span className="font-bold text-sm">My Web Store</span>
        </div>
        <div className="flex items-center gap-4 text-sm">
          <ShoppingCart className="w-5 h-5" />
          <span>John Doe</span>
          <Image
            width={100}
            height={100}
            src="/avatar.jpg"
            alt="User"
            className="w-6 h-6 rounded-full object-cover"
          />
        </div>
      </div>

      {/* General Navigation */}
      <div className="bg-white shadow-sm px-4 py-3 flex flex-wrap justify-between items-center gap-4">
        <div className="flex items-center gap-2">
          <Image
            width={100}
            height={100}
            src="/logo.svg"
            alt="Logo"
            className="h-6 w-6"
          />
          <span className="font-bold text-lg">My Web Store</span>
        </div>

        <div className="flex-grow max-w-xl w-full flex items-center gap-2">
          <input
            type="text"
            placeholder="Search products..."
            className="flex-grow border border-gray-300 rounded-lg px-4 py-2 text-sm"
          />
          <button className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg text-sm">
            <Search size={16} className="inline-block" />
          </button>
        </div>

        <div className="flex items-center gap-3">
          <button className="flex items-center gap-1 text-sm text-gray-700">
            Categories <ChevronDown size={16} />
          </button>
          <ShoppingCart className="w-5 h-5 text-gray-700" />
          <span className="text-sm text-gray-700">John Doe</span>
          <Image
            width={100}
            height={100}
            src="/avatar.jpg"
            alt="User"
            className="w-6 h-6 rounded-full object-cover"
          />
        </div>
      </div>

      {/* Categories only nav */}
      <div className="bg-gray-100 px-4 py-2 text-sm">
        <button className="flex items-center gap-1 text-gray-700">
          Browse Categories <ChevronDown size={16} />
        </button>
      </div>

      {/* Banner placeholder */}
      <div className="w-full bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl text-white text-center py-10 mt-4 mx-4 shadow-md">
        <h2 className="text-2xl font-bold">
          Placeholder for Promotional Banner
        </h2>
      </div>

      {/* Product Grid */}
      <div className="p-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {Array.from({ length: 8 }).map((_, idx) => (
          <div
            key={idx}
            className="rounded-2xl shadow-md overflow-hidden border border-gray-200 bg-white"
          >
            <Image
              width={100}
              height={100}
              src="/headphones.jpg"
              alt="Wireless headset"
              className="w-full h-40 object-contain p-4"
            />
            <div className="p-4 space-y-2">
              <h2 className="text-sm font-semibold text-gray-800">
                Wireless headset
              </h2>
              <div className="flex items-center text-sm text-yellow-500">
                ★★★★☆
                <span className="ml-2 text-gray-500">4.5 (123)</span>
              </div>
              <p className="text-sm text-gray-600">Now only</p>
              <div className="text-xl font-bold text-emerald-600">$99.99</div>
              <button className="w-full bg-emerald-600 text-white rounded-lg py-2 text-sm font-medium hover:bg-emerald-700">
                Buy now
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
