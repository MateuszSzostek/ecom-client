import { ShoppingCart } from "lucide-react";
import { useGetBasketQuery } from "@/client-api/clientApiSlice";
import Link from "next/link";
import { useEffect } from "react";

export default function HeaderBasketButton() {
  const {
    data: userBasket,
    isFetching: isFetchingUserBasket,
    isLoading: isLoadingUserBasket,
  } = useGetBasketQuery(
    {},
    {
      refetchOnMountOrArgChange: true,
      skip: false,
    }
  );

  return (
    <Link href={"/basket"}>
      <button className="flex flex-col items-center text-gray-600 relative group transition hover:cursor-pointer">
        <ShoppingCart color="gray" className="w-5 h-5 mb-1" />
        <span className="relative after:content-[''] after:absolute after:left-0 after:-bottom-0.5 after:w-0 after:h-[2px] after:bg-amber-300 after:transition-all after:duration-300 group-hover:after:w-full">
          Koszyk
        </span>
        {/* Badge */}
        {userBasket?.items?.length && userBasket?.items?.length > 0 && (
          <span className="absolute -top-1 -right-2 bg-red-500 text-white text-xs rounded-full px-1">
            {userBasket.items.reduce((total, item) => total + item.quantity, 0)}
          </span>
        )}
      </button>
    </Link>
  );
}
