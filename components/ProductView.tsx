import React from "react";
import {
  getProductProviderDescription,
  getProductProviderName,
} from "../utils/index";

import { PROVIDER } from "@/types";

import {
  Truck,
  Package,
  RefreshCw,
  Shield,
  CreditCard,
  Zap,
  StickyNote,
  User,
  Star,
  CheckCircle2,
  XCircle,
} from "lucide-react";
import Image from "next/image";

type Comment = {
  name: string;
  date: string;
  rating: number; // ocena 1–5
  text: string;
  pros: string[];
  cons: string[];
};

const comments: Comment[] = [
  {
    name: "Anna K.",
    date: "05.08.2025",
    rating: 5,
    text: "Świetna jakość! Produkt dotarł szybko i dobrze zapakowany.",
    pros: [
      "Darmowa dostawa",
      "Wysoka jakość wykonania",
      "Estetyczne opakowanie",
    ],
    cons: [],
  },
  {
    name: "Marek P.",
    date: "03.08.2025",
    rating: 4,
    text: "Polecam! Wszystko zgodne z opisem, a dostawa błyskawiczna.",
    pros: ["Zgodne z opisem", "Szybka wysyłka"],
    cons: ["Brak instrukcji w języku polskim"],
  },
  {
    name: "Karolina Z.",
    date: "29.07.2025",
    rating: 5,
    text: "Bardzo dobry kontakt ze sprzedawcą, produkt spełnił moje oczekiwania.",
    pros: ["Miły kontakt", "Dobre zabezpieczenie przesyłki"],
    cons: ["Trochę długi czas oczekiwania"],
  },
];

const quantity = 1;
const inStock = 5;

type ProductPreviewPropsType = {
  id: string;
  thumbnail: string;
  title: string;
  shortDescription: string;
  price: number;
  provider: PROVIDER;
  description: string;
  images: string[];
};

export default function ProductPreview(props: ProductPreviewPropsType) {
  const features = [
    { icon: Truck, text: "Darmowa dostawa InPost Paczkomat" },
    { icon: Truck, text: "Darmowa dostawa InPost pod podany adres" },
    { icon: Truck, text: "Darmowa dostawa GLS Paczkomat" },
    { icon: Truck, text: "Darmowa dostawa GLS pod podany adres" },
    { icon: Package, text: "Bezpieczne pakowanie produktu" },
    {
      icon: RefreshCw,
      text: `Możliwość zwrotu w ciągu 14 dni za posrednictwem hurtowni ${getProductProviderName(
        props?.provider
      )}`,
    },
    { icon: Shield, text: "Gwarancja jakosci" },
  ];

  const paymentMethods = [
    { icon: CreditCard, text: "Karta płatnicza" },
    { icon: Zap, text: "BLIK" },
    { icon: StickyNote, text: "Przelew krajowy" },
  ];

  const totalRatings = comments.length;
  const averageRating =
    comments.reduce((sum, c) => sum + c.rating, 0) / totalRatings;

  const ratingCount: Record<number, number> = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
  comments.forEach((c) => {
    ratingCount[c.rating] = (ratingCount[c.rating] || 0) + 1;
  });

  return (
    <div className="content-container mx-auto p-6 bg-gray-900 rounded shadow-md border border-gray-800 text-white space-y-6">
      {/* Top Section */}
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Product Image */}
        <div className="flex-1 rounded relative overflow-hidden">
          {/* Radio inputs */}
          {props?.images?.map((_, idx) => (
            <input
              key={`radio-${idx}`}
              type="radio"
              name={`carousel-${props?.id || "product"}`}
              id={`slide-${props?.id || "product"}-${idx}`}
              className="hidden peer"
              defaultChecked={idx === 0}
            />
          ))}

          {/* Slajdy */}
          <div
            id={`slides-wrapper-${props?.id || "product"}`}
            className={`flex flex-nowrap w-[${
              props?.images?.length * 100
            }%] transition-transform duration-700 ease-in-out`}
            // wysokość największego zdjęcia, np. 600px
          >
            {props?.images?.map((img, idx) => (
              <div
                key={idx}
                className="w-full flex items-center justify-center flex-shrink-0"
              >
                <Image
                  width={100}
                  height={100}
                  src={img}
                  alt={`${props?.title || "Zdjęcie produktu"} ${idx + 1}`}
                  className="w-full h-full object-cover max-h-[600px] rounded"
                />
              </div>
            ))}
          </div>

          {/* Miniatury */}
          <div className=" flex flex-wrap gap-2 justify-center z-10 max-w-full">
            {props?.images?.map((img, idx) => (
              <label
                key={`label-${idx}`}
                htmlFor={`slide-${props?.id || "product"}-${idx}`}
                className="cursor-pointer w-12 h-12 rounded overflow-hidden border-2 border-transparent hover:border-gold transition-colors"
              >
                <Image
                  src={img}
                  width={100}
                  height={100}
                  alt={`Miniatura ${idx + 1}`}
                  className="w-full h-full object-cover"
                />
              </label>
            ))}
          </div>

          {/* CSS */}
          <style>{`
    ${props?.images
      ?.map(
        (_, idx) =>
          `#slide-${props?.id || "product"}-${idx}:checked ~ #slides-wrapper-${
            props?.id || "product"
          } { transform: translateX(-${idx * 100}%); }`
      )
      .join("\n")}
    
    ${props?.images
      ?.map(
        (_, idx) =>
          `#slide-${
            props?.id || "product"
          }-${idx}:checked ~ div > label[for="slide-${
            props?.id || "product"
          }-${idx}"] { border-color: #d4af37; }`
      )
      .join("\n")}
  `}</style>

          {/* Product Info */}
          <div>
            <h2 className="font-semibold text-lg text-white mb-2">
              Informacje o produkcie
            </h2>
            <div
              className="product-info-formatter"
              dangerouslySetInnerHTML={{ __html: props?.description }}
            ></div>
          </div>
        </div>

        {/* Product Details */}
        <div className="flex-1 space-y-4 h-full overflow-y-auto">
          <h1 className="text-2xl font-semibold">{props?.title}</h1>
          <p className="text-gray-300">{props?.shortDescription}</p>

          <div className="text-3xl font-bold text-green-500">
            PLN {props?.price.toFixed(2)}{" "}
            <span className="text-sm font-normal text-green-500">
              Darmowa dostawa
            </span>
          </div>

          <div className="bg-gray-800 text-gray-400 px-4 py-2 rounded font-semibold text-sm">
            Na stanie
            <span className="ml-1 font-normal">
              ({inStock} - sztuk dostepne)
            </span>
          </div>

          {/* Color Selection */}
          {/*
 <div>
            <div className="font-medium mb-2">Color</div>
            <div className="flex flex-wrap gap-2">
              {colors.map(({ name, available }) => (
                <button
                  key={name}
                  disabled={!available}
                  className={`px-4 py-2 border rounded-full text-sm font-medium ${
                    selectedColor === name
                      ? "bg-gold text-gray-900 border-gold"
                      : available
                      ? "text-white border-gray-700 cursor-default"
                      : "text-gray-600 bg-gray-800 cursor-not-allowed"
                  }`}
                  aria-pressed={selectedColor === name}
                  tabIndex={-1}
                >
                  {name}
                </button>
              ))}
            </div>
          </div>
            */}

          {/* Quantity Selector */}
          <div>
            <div className="font-medium mb-2">Ilosc</div>
            <div className="flex items-center gap-2">
              <button
                className="w-8 h-8 border border-gray-700 rounded cursor-not-allowed text-gray-600 bg-gray-800"
                disabled
              >
                −
              </button>
              <span className="px-4 select-none">{quantity}</span>
              <button
                className="w-8 h-8 border border-gray-700 rounded cursor-not-allowed text-gray-600 bg-gray-800 "
                disabled
              >
                +
              </button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col md:flex-row gap-3 mt-4">
            <button
              disabled
              className="p-4 w-full md:w-auto border border-gold text-gold rounded-lg py-1.5 text-xs font-medium hover:bg-gold hover:text-gray-900 transition cursor-not-allowed bg-gray-800"
            >
              Dodaj do koszyka
            </button>
            <button
              disabled
              className="p-4 w-full md:w-auto bg-gold text-gray-900 rounded-lg py-1.5 text-xs font-medium hover:brightness-110 transition cursor-not-allowed"
            >
              Kup teraz
            </button>
          </div>

          <div>
            <div className="font-medium mb-2">Informacje o dostawcy</div>
            <p>
              Dostawca produktu jest{" "}
              <span className="text-gold">
                {getProductProviderName(props?.provider)}
              </span>
            </p>
            <p>
              <span className="text-gold">
                {getProductProviderName(props?.provider)}
              </span>{" "}
              - {getProductProviderDescription(props?.provider)}
            </p>
          </div>
          {/* Features*/}
          <div className="border border-gray-800 rounded-lg overflow-hidden text-sm text-gray-300">
            {features.map(({ icon: Icon, text }, index) => (
              <div
                key={index}
                className="flex items-center gap-2 px-3 py-2 border-b border-gray-800 last:border-b-0"
              >
                <Icon size={16} className="text-gold flex-shrink-0" />
                <span>{text}</span>
              </div>
            ))}
          </div>
          <div className="font-medium mb-2 pt-6">Metody Platnosci</div>
          <div className="border border-gray-800 rounded-lg overflow-hidden text-sm text-gray-300">
            {paymentMethods.map(({ icon: Icon, text }, index) => (
              <div
                key={index}
                className="flex items-center gap-2 px-3 py-2 border-b border-gray-800 last:border-b-0"
              >
                <Icon size={16} className="text-gold flex-shrink-0" />
                <span>{text}</span>
              </div>
            ))}
          </div>
          <div className="pt-6">
            <div className="font-medium mb-2">Opinie kupujących</div>

            <div className="border border-gray-800 rounded-lg p-4 text-gray-300">
              <div className="flex items-center gap-4 mb-3">
                <div className="text-3xl font-bold text-gold">
                  {averageRating.toFixed(1)}
                </div>
                <div>
                  <div className="flex gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        size={16}
                        className={
                          i < Math.round(averageRating)
                            ? "text-gold fill-gold"
                            : "text-gray-600"
                        }
                      />
                    ))}
                  </div>
                  <div className="text-sm text-gray-400">
                    {totalRatings} ocen • {comments.length} komentarzy
                  </div>
                </div>
              </div>

              {/* Rozkład ocen z paskiem */}
              <div className="space-y-1 text-sm">
                {[5, 4, 3, 2, 1].map((rating) => {
                  const count = ratingCount[rating];
                  const percent = totalRatings
                    ? Math.round((count / totalRatings) * 100)
                    : 0;
                  return (
                    <div key={rating} className="flex items-center gap-2">
                      {/* Gwiazdka + liczba */}
                      <div className="flex items-center gap-1 w-8">
                        <span>{rating}</span>
                        <Star size={12} className="text-gold fill-gold" />
                      </div>

                      {/* Pasek progresu */}
                      <div className="flex-1 h-2 bg-gray-800 rounded">
                        <div
                          className="h-full bg-gold rounded"
                          style={{ width: `${percent}%` }}
                        ></div>
                      </div>

                      {/* Liczba ocen */}
                      <span className="text-gray-400 w-10 text-right">
                        {count}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="space-y-3">
              {comments.map((comment, index) => (
                <div
                  key={index}
                  className="border border-gray-800 rounded-lg p-3 text-sm text-gray-300 hover:border-gold transition-colors"
                >
                  {/* Nagłówek */}
                  <div className="flex items-center gap-2 mb-1">
                    <User size={16} className="text-gold" />
                    <span className="font-semibold">{comment.name}</span>
                    <span className="ml-auto text-xs text-gray-500">
                      {comment.date}
                    </span>
                  </div>

                  {/* Gwiazdki */}
                  <div className="flex items-center gap-1 mb-2">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        size={14}
                        className={
                          i < comment.rating
                            ? "text-gold fill-gold"
                            : "text-gray-600"
                        }
                      />
                    ))}
                  </div>

                  {/* Treść komentarza */}
                  <p className="mb-2">{comment.text}</p>

                  {/* Plusy */}
                  {comment.pros.length > 0 && (
                    <div className="mb-1">
                      <span className="font-semibold text-green-400">
                        Plusy:
                      </span>
                      <ul className="ml-4 mt-1 space-y-1">
                        {comment.pros.map((pro, i) => (
                          <li key={i} className="flex items-center gap-1">
                            <CheckCircle2
                              size={14}
                              className="text-green-400"
                            />
                            {pro}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Minusy */}
                  {comment.cons.length > 0 && (
                    <div>
                      <span className="font-semibold text-red-400">
                        Minusy:
                      </span>
                      <ul className="ml-4 mt-1 space-y-1">
                        {comment.cons.map((con, i) => (
                          <li key={i} className="flex items-center gap-1">
                            <XCircle size={14} className="text-red-400" />
                            {con}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
