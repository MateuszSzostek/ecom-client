"use client";

import { useState } from "react";
import Button, { ButtorStyleEnum } from "../Button/Button";
import { useAddToBasketMutation } from "@/client-api/clientApiSlice";
import { useDispatch } from "react-redux";
import { AppDispatch } from "@/config/store";
import { showToast } from "@/client-api/toastsStore";
import { useRouter } from "next/navigation";

export default function BasketOptions({ itemId }: { itemId: number }) {
  const [triggerAddToBasket, addToBasketResult] = useAddToBasketMutation();
  const [amount, setAmount] = useState<number>(1);
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();

  const handleAddToBasket = async () => {
    const result = await triggerAddToBasket({
      productId: itemId,
      quantity: amount,
    });

    if ("data" in result) {
      dispatch(showToast({ message: "Dodano do koszyka!", type: "success" }));
    }
  };

  const handleBuyNow = async () => {
    const result = await triggerAddToBasket({
      productId: itemId,
      quantity: amount,
    });

    if ("data" in result) {
      dispatch(showToast({ message: "Dodano do koszyka!", type: "success" }));
      router.push("/basket");
    }
  };

  const increase = () => setAmount((prev) => prev + 1);
  const decrease = () => setAmount((prev) => (prev > 1 ? prev - 1 : prev));

  return (
    <>
      <div>
        <div className="font-medium mb-2">Ilość</div>
        <div className="flex items-center gap-2">
          <button
            className={`w-8 h-8 border border-gray-300 ${
              amount === 1
                ? "cursor-not-allowed text-gray-400"
                : "hover:bg-gray-100"
            }`}
            onClick={decrease}
            disabled={amount === 1}
          >
            −
          </button>
          <span className="px-4 select-none">{amount}</span>
          <button
            className="w-8 h-8 border border-gray-300 hover:bg-gray-100"
            onClick={increase}
          >
            +
          </button>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-3 mt-4">
        <Button
          variant={ButtorStyleEnum.PRIMARY}
          type="button"
          onClick={handleAddToBasket}
        >
          Dodaj do koszyka
        </Button>
        <Button
          variant={ButtorStyleEnum.SECONDARY}
          type="button"
          onClick={handleBuyNow}
        >
          Kup teraz
        </Button>
      </div>
    </>
  );
}
