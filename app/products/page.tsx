export const dynamic = "force-static";

import ProductList from "@/components/Products/ProductList";
import SidebarFilters from "@/components/Products/SideBarFilters";

export default function Products() {
  return (
    <div className="max-w-[1740px] mx-auto p-6  shadow border border-gray-100 mt-6 bg-white">
      <div className="flex gap-6 ">
        <SidebarFilters />
        <div className="flex-1">
          <ProductList />
        </div>
      </div>
    </div>
  );
}
