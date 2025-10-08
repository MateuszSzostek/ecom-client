"use client";

import { useState, useEffect, useRef } from "react";
import Modal from "../Modal/Modal";
import Button, { ButtorStyleEnum } from "../Button/Button";

type Address = {
  id: number;
  street: string;
  number: string;
  city: string;
  postalCode: string;
  country: string;
};

type AddressSelectorProps = {
  provider: string;
  addresses: Address[];
  onChange: (provider: string, data: any) => void;
};

export default function AddressSelector({
  provider,
  addresses,
  onChange,
}: AddressSelectorProps) {
  const [type, setType] = useState<"PACZKOMAT" | "ADRES" | "">("PACZKOMAT");
  const [selectedAddressId, setSelectedAddressId] = useState<number | null>(
    null
  );
  const [isOpenPickupModal, setIsOpenPickupModal] = useState(false);
  const [selectedInpostPaczkomat, setSelectedInpostPaczkomat] =
    useState<any>(null);
  const widgetContainerRef = useRef<HTMLDivElement | null>(null);
  const [widgetKey, setWidgetKey] = useState(0); // 🔑 Wymusza re-render widgeta

  const handleOpenPickupModal = () => {
    setIsOpenPickupModal(true);
    setWidgetKey((prev) => prev + 1); // Za każdym razem nowy widget
  };
  const handleClosePickupModal = () => setIsOpenPickupModal(false);

  // ✅ Ładowanie SDK tylko raz
  useEffect(() => {
    if (typeof window === "undefined") return;

    if (!document.querySelector("#inpost-widget-style")) {
      const link = document.createElement("link");
      link.id = "inpost-widget-style";
      link.rel = "stylesheet";
      link.href =
        "https://sandbox-global-geowidget-sdk.easypack24.net/inpost-geowidget.css";
      document.head.appendChild(link);
    }

    if (!(window as any).inpostGeoWidgetLoaded) {
      const script = document.createElement("script");
      script.src =
        "https://sandbox-global-geowidget-sdk.easypack24.net/inpost-geowidget.js";
      script.async = true;
      script.onload = () => {
        console.log("✅ InPost GeoWidget załadowany");
        (window as any).inpostGeoWidgetLoaded = true;
      };
      document.body.appendChild(script);
    }
  }, []);

  // ✅ Obsługa eventu wyboru paczkomatu
  useEffect(() => {
    const handleSelect = (event: any) => {
      const point = event.detail;
      setSelectedInpostPaczkomat(point);
      setIsOpenPickupModal(false);

      onChange(provider, {
        deliveryMethod: "LOCKER",
        lockerNumber: point?.name ?? null,
      });
    };

    document.addEventListener("onpointselect", handleSelect);
    return () => document.removeEventListener("onpointselect", handleSelect);
  }, [provider, onChange]);

  // ✅ Renderowanie widgetu ręcznie, po otwarciu modalu
  useEffect(() => {
    if (!isOpenPickupModal || !widgetContainerRef.current) return;
    if (!(window as any).inpostGeoWidgetLoaded) return;

    // Czyścimy starego widgeta
    widgetContainerRef.current.innerHTML = "";

    // Krótkie opóźnienie, by modal się w pełni otworzył (InPost tego wymaga)
    const timeout = setTimeout(() => {
      const widget = document.createElement("inpost-geowidget");
      widget.setAttribute("id", `geowidget-${widgetKey}`);
      widget.setAttribute("onpoint", "onpointselect");
      widget.setAttribute(
        "token",
        "eyJhbGciOiJIUzI1NiJ9.eyJqdGkiOiJkZW1vIiwic3ViIjoiZGVtb0BlYXN5cGFjay5wbCIsImlhdCI6MTY4MTU3MDAwMCwiZXhwIjo0MDAwMDAwMDAwfQ.fv5Ykh5sBB5ftqH5-4n8vN-w7pmFzXj2IxU9VYv3KgA"
      );
      widget.setAttribute("country", "PL");
      widget.setAttribute("language", "pl");
      widget.setAttribute("config", "parcelCollect");
      widget.style.width = "100%";
      widget.style.height = "600px";
      widget.style.display = "block";
      widgetContainerRef.current?.appendChild(widget);
    }, 100);

    return () => clearTimeout(timeout);
  }, [isOpenPickupModal, widgetKey]);

  useEffect(() => {
    if (type === "PACZKOMAT") {
      setSelectedAddressId(null);
      onChange(
        provider,
        selectedInpostPaczkomat
          ? {
              deliveryMethod: "LOCKER",
              lockerNumber: selectedInpostPaczkomat.name,
            }
          : {
              deliveryMethod: "LOCKER",
            }
      );
    } else if (type === "ADRES") {
      setSelectedInpostPaczkomat(null);
      const address = addresses.find((a) => a.id === selectedAddressId);
      onChange(
        provider,
        address
          ? {
              deliveryMethod: "HOME",
              addressId: address.id,
            }
          : {
              deliveryMethod: "HOME",
            }
      );
    } else {
      onChange(provider, null);
    }
  }, [type]);
  return (
    <>
      <div className="border border-gray-200 rounded-lg p-4 bg-gray-50 mb-6">
        <h3 className="font-semibold mb-3 text-lg">Dostawa dla: {provider}</h3>

        {/* Typ dostawy */}
        <div className="flex gap-6 mb-4">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              name={`delivery-${provider}`}
              value="PACZKOMAT"
              checked={type === "PACZKOMAT"}
              onChange={() => setType("PACZKOMAT")}
            />
            <span>Paczkomat</span>
          </label>

          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              name={`delivery-${provider}`}
              value="ADRES"
              checked={type === "ADRES"}
              onChange={() => setType("ADRES")}
            />
            <span>Adres domowy</span>
          </label>
        </div>

        {/* PACZKOMAT */}
        {type === "PACZKOMAT" && (
          <div className="mt-3">
            <Button onClick={handleOpenPickupModal}>Wybierz paczkomat</Button>

            {selectedInpostPaczkomat && (
              <div className="mt-3 p-3 border border-gray-300 rounded">
                <strong>Wybrany punkt:</strong> {selectedInpostPaczkomat.name}
                <br />
                {selectedInpostPaczkomat.address?.line1},{" "}
                {selectedInpostPaczkomat.address?.city}
              </div>
            )}
          </div>
        )}

        {/* ADRES */}
        {type === "ADRES" && (
          <div className="mt-3">
            <label className="block text-sm font-medium mb-1">
              Wybierz adres
            </label>
            <select
              value={selectedAddressId ?? ""}
              onChange={(e) => {
                const id = Number(e.target.value);
                setSelectedAddressId(id);
                const address = addresses.find((a) => a.id === id);

                onChange(provider, {
                  deliveryMethod: "HOME",
                  addressId: address?.id ?? null,
                });
              }}
              className="border border-gray-300 rounded px-3 py-2 w-full"
            >
              <option value="">-- Wybierz adres --</option>
              {addresses.map((addr) => (
                <option key={addr.id} value={addr.id}>
                  {addr.street} {addr.number}, {addr.city} {addr.postalCode},{" "}
                  {addr?.post}, {addr?.country}
                </option>
              ))}
            </select>
          </div>
        )}

        {!type && (
          <p className="text-sm text-gray-500">
            Wybierz sposób dostawy dla tego sprzedawcy.
          </p>
        )}
      </div>

      {/* MODAL Z MAPĄ */}
      <Modal
        isOpen={isOpenPickupModal}
        onClose={handleClosePickupModal}
        title="Wybierz paczkomat"
        size="lg"
        footer={
          <Button
            variant={ButtorStyleEnum.SECONDARY}
            onClick={handleClosePickupModal}
          >
            Anuluj
          </Button>
        }
      >
        <div ref={widgetContainerRef}></div>
      </Modal>
    </>
  );
}
