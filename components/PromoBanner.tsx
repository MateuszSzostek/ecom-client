import React from "react"
import { ArrowRight } from "lucide-react"

export default function PromoBanner() {
  return (
    <div className="relative rounded-2xl bg-gradient-to-r from-blue-600 to-violet-600 text-white overflow-hidden shadow-md p-6 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6">
      {/* Dekoracyjne kółka */}
      <div className="absolute top-0 left-0 w-24 h-24 bg-blue-500 opacity-20 rounded-full -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-28 h-28 bg-violet-500 opacity-20 rounded-full translate-x-1/2 translate-y-1/2" />
      <div className="absolute top-4 right-16 w-6 h-6 bg-purple-500 opacity-30 rounded-full" />

      {/* Treść banera */}
      <div>
        <span className="bg-blue-700 text-xs font-semibold px-3 py-1 rounded-full inline-block mb-2 shadow-sm">
          JUST RELEASED
        </span>
        <h2 className="text-3xl sm:text-4xl font-bold text-white">
          New Collection <span className="text-white/70">Launch</span>
        </h2>
        <p className="mt-2 text-white/80 text-sm sm:text-base max-w-md">
          Exclusive designs at special introductory prices. Limited time offer
          ending soon. Don’t miss out.
        </p>
      </div>

      {/* Przycisk */}
      <button className="mt-4 sm:mt-0 bg-white text-blue-600 font-semibold px-6 py-3 rounded-full shadow hover:bg-gray-100 flex items-center gap-2 text-sm">
        Shop Now <ArrowRight size={16} />
      </button>
    </div>
  )
}
