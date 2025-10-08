"use client";

import Image from "next/image";
import Button from "@/components/Button/Button";
import {
  useGetBasketQuery,
  useAddToBasketMutation,
  useRemoveFromBasketMutation,
  useGetPersonalDataQuery,
  useCreatePurchaseMutation,
} from "@/client-api/clientApiSlice";
import { useMemo, useState } from "react";
import AddressSelector from "@/components/new-design/AddressSelector";
import {
  CreateOrderRequest,
  DeliveryMethod,
  PaymentMethod,
  ProviderShippingInfo,
} from "@/client-api/clientApiTypes";

export default function Basket() {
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

  const {
    data: personalData,
    isLoading: isLoadingPersonalData,
    isFetching: isFetchingPersonalData,
  } = useGetPersonalDataQuery({});

  const [addToBasket] = useAddToBasketMutation();
  const [removeFromBasket] = useRemoveFromBasketMutation();
  const [createPurchase] = useCreatePurchaseMutation();

  // grupujemy produkty wg providera
  const groupedByProvider = useMemo(() => {
    if (!userBasket?.items) return {};
    return userBasket.items.reduce<Record<string, typeof userBasket.items>>(
      (acc, item) => {
        if (!acc[item.provider]) acc[item.provider] = [];
        acc[item.provider].push(item);
        return acc;
      },
      {}
    );
  }, [userBasket]);

  const increaseQuantity = async (itemId: number) => {
    try {
      await addToBasket({ productId: itemId, quantity: 1 }).unwrap();
    } catch (e) {
      console.error("Failed to increase quantity:", e);
    }
  };

  const decreaseQuantity = async (itemId: number, currentQty: number) => {
    try {
      if (currentQty > 1) {
        await removeFromBasket({ productId: itemId, quantity: 1 }).unwrap();
      } else {
        await removeFromBasket({ productId: itemId, removeAll: true }).unwrap();
      }
    } catch (e) {
      console.error("Failed to decrease quantity:", e);
    }
  };

  // obliczanie subtotalu (cena * ilość)
  const subtotal = useMemo(() => {
    if (!userBasket?.items) return 0;
    return userBasket.items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
  }, [userBasket]);

  const [shippingData, setShippingData] = useState<
    Record<string, ProviderShippingInfo>
  >({
    ikonka: { deliveryMethod: DeliveryMethod.LOCKER },
  });
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleChangeAddress = (provider: string, data: any) => {
    // jeśli użytkownik coś faktycznie wybrał — usuwamy komunikat błędu
    if (data?.deliveryMethod || data?.lockerNumber || data?.addressId) {
      setErrorMessage(null);
    }

    console.warn(data);

    setShippingData((prev) => ({
      ...prev,
      [provider]: {
        deliveryMethod: data?.deliveryMethod ?? DeliveryMethod.HOME, // jeśli nie podano, zostaje HOME
        lockerNumber: data?.lockerNumber ?? null,
        addressId: data?.addressId ?? null,
      },
    }));
  };

  const isCheckoutDisabled = useMemo(() => {
    if (!userBasket?.items?.length) return true;
    const providers = Object.keys(groupedByProvider);
    return providers.some((p) => !shippingData[p]);
  }, [shippingData, groupedByProvider, userBasket]);

  // walidacja przed checkoutem
  const validateBeforeCheckout = () => {
    if (!userBasket?.items) return false;

    const providers = Object.keys(groupedByProvider);
    for (const provider of providers) {
      const info = shippingData[provider];

      console.warn(info);
      if (!info) {
        setErrorMessage(
          `Nie wybrano sposobu dostawy dla sprzedawcy: ${provider}`
        );
        return false;
      } else if (
        info.deliveryMethod === DeliveryMethod.LOCKER &&
        !info.lockerNumber
      ) {
        setErrorMessage(`Musisz wybrać paczkomat dla sprzedawcy: ${provider}`);
        return false;
      } else if (
        info.deliveryMethod === DeliveryMethod.HOME &&
        !info.addressId
      ) {
        setErrorMessage(
          `Musisz wybrać adres domowy dla sprzedawcy: ${provider}`
        );
        return false;
      }
    }

    setErrorMessage(null);
    return true;
  };

  const handleCreatePurchase = async () => {
    if (!validateBeforeCheckout()) return;
    const payload: CreateOrderRequest = {
      paymentMethod: PaymentMethod.CARD,
      shippingInfoByProvider: shippingData,
    };

    console.warn("📦 Payload createPurchase:", payload);

    try {
      // const result = await createPurchase(payload).unwrap();
      // console.log("✅ Purchase created:", result);
    } catch (err) {
      // console.error("❌ Error creating purchase:", err);
    }
  };

  return (
    <>
      <div className="max-w-[1740px] mx-auto mt-6">
        {!isLoadingUserBasket && userBasket && (
          <div className="flex gap-6">
            {/* Left section */}
            <div className="w-full bg-white rounded-lg p-6 shadow-sm">
              {/* Title */}
              <h2 className="text-2xl font-semibold mb-6">
                Twój koszyk ({userBasket?.items?.length})
              </h2>

              {/* Items grouped by provider */}
              <div className="space-y-8">
                {Object.entries(groupedByProvider).map(([provider, items]) => (
                  <div key={provider}>
                    <h3 className="text-lg font-medium mb-4">
                      Sprzedawca: {provider}
                    </h3>
                    <div className="space-y-6">
                      {items
                        .filter((el) => el.quantity > 0) // <-- tutaj filtr
                        .map((el) => (
                          <div
                            key={el.id}
                            className="flex items-start justify-between border-b pb-4"
                          >
                            {/* Left: product info */}
                            <div className="flex gap-4">
                              <Image
                                src={el.thumbnail}
                                alt={el.name}
                                width={190}
                                height={140}
                                className="rounded object-cover"
                              />
                              <div>
                                <h4 className="font-medium">{el.name}</h4>
                                <p className="text-sm text-gray-500">
                                  {el.shortDescription}
                                </p>
                                <p className="text-sm text-gray-500">
                                  Cena: {el.price.toFixed(2)} zł
                                </p>
                                <p className="text-sm text-gray-500">
                                  Seller: {el.provider}
                                </p>
                                <div className="flex gap-3 mt-2">
                                  <button
                                    className="text-red-500 text-sm font-medium"
                                    onClick={() =>
                                      removeFromBasket({
                                        productId: el.id,
                                        removeAll: true,
                                      })
                                    }
                                  >
                                    Remove
                                  </button>
                                </div>
                              </div>
                            </div>

                            {/* Right: quantity */}
                            <div>
                              <div className="font-medium mb-2">Ilość</div>
                              <div className="flex items-center gap-2">
                                <button
                                  className="w-8 h-8 border border-gray-300 cursor-pointer text-gray-800"
                                  onClick={() =>
                                    decreaseQuantity(el.id, el.quantity)
                                  }
                                >
                                  −
                                </button>
                                <span className="px-4 select-none">
                                  {el.quantity}
                                </span>
                                <button
                                  className="w-8 h-8 border border-gray-300 cursor-pointer text-gray-800"
                                  onClick={() => increaseQuantity(el.id)}
                                >
                                  +
                                </button>
                              </div>
                              <div className="text-right text-sm text-gray-600 mt-2">
                                Razem: {(el.price * el.quantity).toFixed(2)} zł
                              </div>
                            </div>
                          </div>
                        ))}
                    </div>
                    <AddressSelector
                      provider={provider}
                      addresses={personalData?.addresses ?? []}
                      onChange={handleChangeAddress}
                    />
                  </div>
                ))}
              </div>

              {/* Footer buttons */}
              <div className="flex justify-between items-center mt-6">
                <button className="flex items-center gap-2 text-blue-600 font-medium">
                  ← Back to shop
                </button>
                <button className="text-gray-500 text-sm font-medium">
                  Remove all
                </button>
              </div>
            </div>

            {/* Sidebar */}
            <div className="max-w-sm space-y-4">
              {/* Summary */}
              <div className="bg-white p-4 rounded-lg shadow-sm">
                <div className="flex justify-between text-sm mb-2">
                  <span>Subtotal:</span>
                  <span>{subtotal.toFixed(2)} zł</span>
                </div>
                <div className="flex justify-between text-sm mb-2">
                  <span>Discount:</span>
                  <span className="text-red-500">- 0.00 zł</span>
                </div>
                <div className="flex justify-between text-sm mb-4">
                  <span>Tax:</span>
                  <span className="text-green-600">+ 0.00 zł</span>
                </div>
                <div className="flex justify-between font-semibold text-lg mb-4">
                  <span>Total:</span>
                  <span>{subtotal.toFixed(2)} zł</span>
                </div>
                <Button
                  className="flex w-full"
                  onClick={handleCreatePurchase}
                  disabled={isCheckoutDisabled}
                >
                  Checkout
                </Button>
                {errorMessage && (
                  <p className="text-red-500 text-sm text-center mt-2">
                    {errorMessage}
                  </p>
                )}
                <div className="flex justify-center gap-2 mt-3">
                  <span className="text-gray-400 text-xs">AMEX</span>
                  <span className="text-gray-400 text-xs">Mastercard</span>
                  <span className="text-gray-400 text-xs">PayPal</span>
                  <span className="text-gray-400 text-xs">Visa</span>
                  <span className="text-gray-400 text-xs">ApplePay</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
