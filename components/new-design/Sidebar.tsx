import { ChevronDown, Search } from "lucide-react";
import CategoriesPopup from "../CategoriesPopup";
import Image from "next/image";
import categoriesBg from "@/public/assets/images/raster/categories.jpg";

const categories = [
  "Automobiles",
  "Clothes and wear",
  "Home interiors",
  "Computer and tech",
  "Tools, equipments",
  "Sports and outdoor",
  "Animal and pets",
  "Machinery tools",
  "More category",
];

export default function Sidebar() {
  return (
    <aside className="relative w-64 bg-white/75 p-4 rounded-sm shadow hidden md:block ">
      <Image
        src={categoriesBg}
        alt="Sidebar background"
        fill
        className="object-cover bg-white/75 rounded-sm"
        priority
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-white/30" />
      <ul className="space-y-2 text-sm">
        <div className="flex-grow max-w-2xl w-full flex items-center gap-2">
          <div className="text-sm relative group inline-block w-full">
            <button className=" flex items-center gap-1 text-sm bg-gold px-4 py-2 font-semibold shadow-md cursor-pointer text-gray-700">
              Przegladaj kategorie <ChevronDown size={16} />
            </button>

            {/* Popup */}
            <div
              className="
      hidden
      group-hover:block
      absolute
      top-full
      left-0
      
      bg-gray-900
      border
      border-gray-700
      rounded-lg
      shadow-lg
      w-48
      z-50
      text-white
    "
            >
              <CategoriesPopup />
            </div>
          </div>
        </div>

        {/*
        categories.map((cat) => (
          <li
            key={cat}
            className="cursor-pointer hover:text-blue-600 transition text-xs"
          >
            {cat}
          </li>
        ))*/}
      </ul>
    </aside>
  );
}
