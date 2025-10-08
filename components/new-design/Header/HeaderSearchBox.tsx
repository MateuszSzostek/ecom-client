"use client";

import { useState } from "react";
import { setSearchData } from "@/client-api/clientStore";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "@/config/store";
import Button, { ButtorStyleEnum } from "@/components/Button/Button";
import { useRouter } from "next/navigation";

export default function HeaderSearchBox() {
  const router = useRouter();
  const { searchData } = useSelector((store: RootState) => store.clientStore);
  const dispatch = useDispatch();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState(null);

  const updateSearchData = (newSearch: string, newCategory: string) => {
    dispatch(
      setSearchData({
        ...searchData,
        productName: newSearch,
        category: newCategory,
      })
    );
  };

  const handleSearchChange = (value: string) => {
    setSearch(value);
    updateSearchData(value, category);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    router.push("/products");
  };

  const handleCategoryChange = (value: string) => {
    setCategory(value);
    updateSearchData(search, value);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateSearchData(search, category);
  };

  return (
    <form onSubmit={handleSearch} className="flex flex-1 max-w-2xl mx-6">
      <input
        type="text"
        value={search}
        onChange={(e) => handleSearchChange(e.target.value)}
        placeholder="Szukaj"
        className="flex-1 border border-gray-300 rounded-l-xs px-3 py-1 focus:outline-none"
      />

      {/* Select wrapper */}
      <div className="relative">
        <select
          value={category ? category : ""}
          onChange={(e) => handleCategoryChange(e.target.value)}
          className="h-full border-t border-b border-gray-300 px-3 py-1 text-sm pr-8
                 appearance-none bg-white"
        >
          <option>Wszystkie kategorie</option>
          <option>Electronics</option>
          <option>Fashion</option>
          <option>Home</option>
          <option>Sports</option>
        </select>
        <span className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-gray-500">
          ▼
        </span>
      </div>

      <Button variant={ButtorStyleEnum.PRIMARY} type="submit">
        Szukaj
      </Button>
    </form>
  );
}
