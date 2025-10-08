import Logo from "@/assets/images/components/Logo";
import {
  User,
  Package,
  ShoppingCart,
  User2,
  User2Icon,
  UserCheck,
  UserCircle,
  UserCircle2,
} from "lucide-react";
import Image from "next/image";
import HeaderSearchBox from "./HeaderSearchBox";
import Link from "next/link";
import HeaderBasketButton from "./HeaderBasketButton";
import Diamond from "@/assets/images/components/Diamond";
import HeaderProfileButton from "./HeaderProfileButton";

export default function Header() {
  return (
    <header className="bg-white shadow">
      <div className="max-w-7xl mx-auto px-4 py-1 flex items-center justify-between gap-6">
        {/* Logo */}
        <Link href={"/"}>
          <div className="flex items-center gap-2">
            <Diamond />
            <span className="text-xl font-bold text-gray-700">Shoplo</span>
          </div>
        </Link>

        {/* Search bar with category selector */}
        <HeaderSearchBox />

        {/* User actions with icons */}
        <div className="flex items-center gap-6 text-sm">
          <Link href={"/orders"}>
            <button className="flex flex-col items-center text-gray-600 relative group transition hover:cursor-pointer">
              <Package color="gray" className="w-5 h-5 mb-1" />
              <span className="relative after:content-[''] after:absolute after:left-0 after:-bottom-0.5 after:w-0 after:h-[2px] after:bg-amber-300 after:transition-all after:duration-300 group-hover:after:w-full">
                Zamówienia
              </span>
            </button>
          </Link>

          <HeaderBasketButton />

          <HeaderProfileButton />
        </div>
      </div>
    </header>
  );
}
