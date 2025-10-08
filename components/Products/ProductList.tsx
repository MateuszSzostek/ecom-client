"use client";

import SearchProductCard from "./SearchProductCard";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { RootState } from "@/config/store";
import { useSearchProductsQuery } from "@/client-api/clientApiSlice";
import "./styles.css";

const products = [
  {
    title: "Canon Camera EOS 2000, Black 10x zoom",
    price: "$998.00",
    oldPrice: "$1128.00",
    rating: 4.5,
    orders: 154,
    freeShipping: true,
    image: "https://via.placeholder.com/150",
  },
  {
    title: "GoPro HERO6 4K Action Camera - Black",
    price: "$998.00",
    rating: 4.5,
    orders: 154,
    freeShipping: true,
    image: "https://via.placeholder.com/150",
  },
  // add more...
];

export default function ProductList() {
  const { searchData } = useSelector((store: RootState) => store.clientStore);
  const debouncedSearchData = useDebounce(searchData, 500); // 500ms debounce

  const {
    data: productsData,
    isFetching: isFetchingProductsData,
    isLoading: isLoadingProductsData,
  } = useSearchProductsQuery(
    {
      name: debouncedSearchData?.productName,
      minPrice: debouncedSearchData?.minPrice,
      maxPrice: debouncedSearchData?.maxPrice,
      category: debouncedSearchData?.category,
      ratings: debouncedSearchData?.ratings,
    },
    {
      refetchOnMountOrArgChange: true,
      skip: false,
    }
  );

  useEffect(() => {
    if (!isFetchingProductsData && productsData) {
      console.warn(productsData);
    }
  }, [isFetchingProductsData, isLoadingProductsData]);

  return (
    <>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold">
          Znaleziono produktow: {productsData?.totalElements}
          {searchData?.category && (
            <>
              {" w: "}
              <span className="text-blue-500">{searchData?.category}</span>
            </>
          )}
        </h2>
        <div className="flex gap-2 text-sm">
          <button className="w-full border border-gray-300 rounded-sm py-2 px-3 hover:bg-gray-100 text-sm font-medium hover:cursor-pointer flex-nowrap">
            Zweryfikowane
          </button>
          <button className="w-full border border-gray-300 rounded-sm py-2 px-3 hover:bg-gray-100 text-sm font-medium hover:cursor-pointer">
            Polecane
          </button>
        </div>
      </div>
      <div className="space-y-4">
        {isFetchingProductsData && (
          <>
            <div className="loader">
              <div className="cell d-0"></div>
              <div className="cell d-1"></div>
              <div className="cell d-2"></div>

              <div className="cell d-1"></div>
              <div className="cell d-2"></div>

              <div className="cell d-2"></div>
              <div className="cell d-3"></div>

              <div className="cell d-3"></div>
              <div className="cell d-4"></div>
            </div>
          </>
        )}
        {!isFetchingProductsData &&
          productsData?.content?.map((p, i) => (
            <SearchProductCard
              key={i}
              title={p?.name}
              price={p?.price}
              rating={p?.rating}
              thumbnail={p?.thumbnail}
              shortDescription={p?.shortDescription}
              handle={p?.handle}
            />
          ))}
      </div>
    </>
  );
}

export function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}
