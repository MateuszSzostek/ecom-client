"use client";

import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/config/store";
import { setSearchData } from "@/client-api/clientStore";

export default function SidebarFilters() {
  const { searchData } = useSelector((store: RootState) => store.clientStore);
  const dispatch = useDispatch();
  const [minPrice, setMinPrice] = useState<number>(null);
  const [maxPrice, setMaxPrice] = useState<number>(null);
  const [ratings, setRatings] = useState<number[]>([]);

  const updateSearchData = (
    newMin: number,
    newMax: number,
    newRatings: number[]
  ) => {
    dispatch(
      setSearchData({
        ...searchData,
        minPrice: newMin,
        maxPrice: newMax,
        ratings: newRatings,
      })
    );
  };

  const handleMinChange = (value: string) => {
    const num = Number(value);
    if (!isNaN(num)) {
      const validMin = num === 0 ? undefined : num;
      setMinPrice(validMin);
      updateSearchData(validMin, maxPrice, ratings);
    }
  };

  const handleMaxChange = (value: string) => {
    const num = Number(value);
    if (!isNaN(num)) {
      const validMax = num === 0 ? undefined : num;
      setMaxPrice(validMax);
      updateSearchData(minPrice, validMax, ratings);
    }
  };

  const toggleRating = (rating: number) => {
    let newRatings: number[];
    if (ratings.includes(rating)) {
      newRatings = ratings.filter((r) => r !== rating);
    } else {
      newRatings = [...ratings, rating].sort((a, b) => b - a);
    }
    setRatings(newRatings);
    updateSearchData(minPrice, maxPrice, newRatings);
  };

  return (
    <aside className="w-64 p-4 bg-white rounded-sm border-amber-500 shadow-sm space-y-6">
      <div>
        <h4 className="font-semibold mb-2">Przedział cenowy</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-2">
          <input
            value={minPrice}
            className="p-1 border border-gray-300 rounded outline-none focus:border-amber-300"
            type="number"
            placeholder="Cena minimalna"
            onChange={(e) => handleMinChange(e.target.value)}
          />
          <input
            value={maxPrice}
            className="p-1 border border-gray-300 rounded outline-none focus:border-amber-300"
            type="number"
            placeholder="Cena maksymalna"
            onChange={(e) => handleMaxChange(e.target.value)}
          />
        </div>
      </div>

      <div>
        <h4 className="font-semibold mb-2">Ratings</h4>
        <ul className="space-y-1 text-gray-600 text-sm">
          {[5, 4, 3, 2, 1].map((r) => (
            <li key={r}>
              <input
                type="checkbox"
                checked={ratings.includes(r)}
                onChange={() => toggleRating(r)}
                className="mr-2"
              />
              {"⭐".repeat(r)}
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h4 className="font-semibold mb-2">Category</h4>
        <ul className="space-y-1 text-gray-600 text-sm">
          <li>Mobile accessory</li>
          <li>Electronics</li>
          <li>Smartphones</li>
          <li>Modern tech</li>
        </ul>
      </div>
    </aside>
  );
}
