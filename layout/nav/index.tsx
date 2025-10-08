import { Suspense } from "react";

//import { listRegions } from "@lib/data/regions"
//import { StoreRegion } from "@medusajs/types"
//import LocalizedClientLink from "@modules/common/components/localized-client-link"
//import CartButton from "@modules/layout/components/cart-button"
//import SideMenu from "@modules/layout/components/side-menu"
import {
  ShoppingCart,
  User,
  ChevronDown,
  Search,
  User2,
  Heart,
} from "lucide-react";
//import shopeoLogo from "../../../../assets/images/raster/shopeo-logo-128.png"
//import PromoBanner from "temporary/PromoBanner"
//import CategoriesPopup from "temporary/CategoriesPopup"
import CategoriesPopup from "@/components/CategoriesPopup";
import Logo from "@/assets/images/components/Logo";

export default async function Nav() {
  //  const regions = await listRegions().then((regions: StoreRegion[]) => regions)

  // / style={{ borderColor: "gray", borderBottom: "1px solid" }}

  return (
    <>
      <div className="content-container mb-8 ">
        <div style={{ borderBottom: "1px solid" }} className="border-gray-300">
          <div className=" flex-1 mx-auto w-full max-w-[1440px]">
            <div
              className="font-sans content-container flex items-center p-0"
              style={{ height: "64px" }}
            >
              {/* Top Navigation (small banner placeholder) */}
              <div className="w-full e flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <Logo />
                  <span
                    className="font-bold text-md text-gray-700"
                    // style={{ color: "var(--gold)" }}
                  >
                    Shopeo
                  </span>
                </div>

                <div className="flex-grow max-w-2xl w-full flex items-center gap-2 ">
                  <input
                    type="text"
                    placeholder="Szukaj produktow..."
                    className="w-full border border-gray-500 px-4 py-2 text-sm text-white placeholder-gray-400 focus:outline-none focus:border-[var(--gold)]"
                  />
                  <button className="bg-gold hover:brightness-110 text-gray-950 px-4 py-2  text-sm font-medium transition shadow-md">
                    <Search size={16} className="inline-block" />
                  </button>
                  {/* Categories only nav */}
                  <div className="text-sm relative group inline-block">
                    <button
                      className="
      flex items-center gap-1 
      bg-gold 
    
      px-4 py-2 
      font-semibold 
      shadow-md 
      hover:bg-yellow-500 
      hover:text-gray-900 
      transition 
      cursor-pointer
      select-none
      whitespace-nowrap text-gray-700
    "
                    >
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

                <div className="flex items-center gap-3">
                  <Heart className="w-5 h-5 hover:text-gold transition" />
                  <ShoppingCart className="w-5 h-5 hover:text-gold transition" />
                  <User2 className="w-5 h-5 hover:text-gold transition" />
                  <span className="text-sm text-gray-700">Jan Kowalski</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
