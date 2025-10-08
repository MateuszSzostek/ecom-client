export const dynamic = "force-static";

import React from "react";
import {
  getProductProviderDescription,
  getProductProviderName,
} from "../../utils/index";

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
  CheckCircle2,
  XCircle,
} from "lucide-react";
import Image from "next/image";
import { Star, ShieldCheck, Globe } from "lucide-react";
import ImageGalery from "./ImageGallery";
import BasketOptions from "./BasketOptions";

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
    <>
      <div className="max-w-6xl mx-auto p-6 rounded-sm shadow border border-gray-100 mt-6 bg-white">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
          {/* Left - Images */}
          <ImageGalery images={props?.images} />

          {/* Middle - Product Info */}
          <div className="space-y-3 col-span-3">
            <span className="text-green-600 font-medium">✔ In stock</span>
            <h2 className="text-lg font-semibold">{props?.title}</h2>

            <div className="text-3xl font-bold text-green-500">
              PLN {props?.price.toFixed(2)}{" "}
              <span className="text-sm font-normal text-green-500">
                Darmowa dostawa
              </span>
            </div>

            <div className="text-gray-400 py-1 rounded font-semibold text-sm">
              Na stanie
              <span className="ml-1 font-normal">
                ({inStock} - sztuk dostepne)
              </span>
            </div>

            <div className="flex items-center gap-2 text-sm">
              <>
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
                    {totalRatings} ocen • {comments.length} komentarzy • 154
                    sprzedanych
                  </div>
                </div>
              </>
            </div>

            <p className="text-gray-800 text-sm">{props?.shortDescription}</p>
            {/* Quantity Selector */}
            {/* Action Buttons */}
            <BasketOptions itemId={props?.id} />

            <div>
              <div className="font-medium mb-2 text-sm text-gray-700 ">
                Informacje o dostawcy
              </div>
              <p>
                <span className="text-gray-700  text-sm">
                  Dostawca produktu jest{" "}
                </span>{" "}
                <span className="text-gray-700 font-black text-sm">
                  {getProductProviderName(props?.provider)}
                </span>
              </p>
              <p>
                <span className="text-gray-700 font-black text-sm">
                  {getProductProviderName(props?.provider)}
                </span>{" "}
                <span className="text-gray-700  text-sm">
                  - {getProductProviderDescription(props?.provider)}
                </span>{" "}
              </p>
            </div>

            <div className="text-sm space-y-2"></div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-6 rounded-sm shadow border border-gray-100 mt-6 bg-white">
        <div className="grid grid-cols-1 md:grid-cols-6 gap-6">
          <div className="col-span-4">
            <div>
              <h2 className="font-semibold text-lg text-gray-700 mb-2">
                Informacje o produkcie
              </h2>
              <div
                className="product-info-formatter text-gray-700"
                dangerouslySetInnerHTML={{ __html: props?.description }}
              ></div>
            </div>

            <div className="pt-6">
              <div className="font-medium mb-2 text-sm">Opinie kupujących</div>

              <div className="rounded-sm py-4 px-2 text-gray-700">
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
                        <div className="flex-1 h-2 bg-gray-600 rounded">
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
                    className="border border-gray-300 rounded-sm p-3 text-sm text-gray-700 hover:border-gold transition-colors"
                  >
                    {/* Nagłówek */}
                    <div className="flex items-center gap-2 mb-1">
                      <User size={16} className="text-gold" />
                      <span className="font-semibold">{comment.name}</span>
                      <span className="ml-auto text-xs text-gray-700">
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
          <div className="col-span-2">
            <div className="border border-gray-300 rounded-sm overflow-hidden text-sm text-gray-700">
              {features.map(({ icon: Icon, text }, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 px-3 py-2 border-b border-gray-300 last:border-b-0"
                >
                  <Icon size={16} className="text-gold flex-shrink-0" />
                  <span>{text}</span>
                </div>
              ))}
            </div>
            <div className="font-medium mb-2 pt-6">Metody Platnosci</div>
            <div className="border border-gray-300 rounded-sm overflow-hidden text-sm text-gray-700">
              {paymentMethods.map(({ icon: Icon, text }, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 px-3 py-2 border-b border-gray-300 last:border-b-0"
                >
                  <Icon size={16} className="text-gold flex-shrink-0" />
                  <span>{text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
