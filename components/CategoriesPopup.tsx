import Image from "next/image";
import React from "react";

export default function CategoriesPopup() {
  return (
    <div className="absolute left-0 top-0 z-50 w-[960px] p-6 bg-gray-800 shadow-xl border border-gray-700 rounded-lg grid grid-cols-5 gap-6 text-sm text-gray-300">
      {/* Kolumna 1 */}
      <div className="space-y-1">
        <h4 className="text-gold font-semibold">Elektronika</h4>
        <ul className="space-y-1">
          <li className="hover:text-gold cursor-pointer">Moda</li>
          <li className="hover:text-gold cursor-pointer">Dom i ogród</li>
          <li className="hover:text-gold cursor-pointer">Supermarket</li>
          <li className="hover:text-gold cursor-pointer">Dziecko</li>
          <li className="hover:text-gold cursor-pointer">Uroda</li>
          <li className="hover:text-gold cursor-pointer">Zdrowie</li>
          <li className="hover:text-gold cursor-pointer">Kultura i rozrywka</li>
          <li className="hover:text-gold cursor-pointer">Sport i turystyka</li>
          <li className="hover:text-gold cursor-pointer">Motoryzacja</li>
          <li className="hover:text-gold cursor-pointer">Nieruchomości</li>
          <li className="hover:text-gold cursor-pointer">Kolekcje i sztuka</li>
          <li className="hover:text-gold cursor-pointer">Firma i usługi</li>
        </ul>
      </div>

      {/* Kolumna 2 */}
      <div className="space-y-4">
        <div>
          <h4 className="font-semibold mb-1 text-white">
            Telefony i akcesoria
          </h4>
          <ul className="space-y-1">
            <li className="hover:text-gold cursor-pointer">Smartfony</li>
            <li className="hover:text-gold cursor-pointer">Smartwatche</li>
            <li className="hover:text-gold cursor-pointer">Tablety</li>
            <li className="hover:text-gold cursor-pointer">Akcesoria GSM</li>
            <li className="hover:text-gold cursor-pointer">
              Etui, pokrowce i obudowy
            </li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-1 text-white">AGD małe</h4>
          <ul className="space-y-1">
            <li className="hover:text-gold cursor-pointer">
              Frytkownice beztłuszczowe
            </li>
            <li className="hover:text-gold cursor-pointer">
              Odkurzacze pionowe
            </li>
            <li className="hover:text-gold cursor-pointer">Do kuchni</li>
            <li className="hover:text-gold cursor-pointer">
              Higiena i pielęgnacja
            </li>
          </ul>
        </div>
      </div>

      {/* Kolumna 3 */}
      <div className="space-y-4">
        <div>
          <h4 className="font-semibold mb-1 text-white">Komputery</h4>
          <ul className="space-y-1">
            <li className="hover:text-gold cursor-pointer">Laptopy</li>
            <li className="hover:text-gold cursor-pointer">
              Części do laptopów
            </li>
            <li className="hover:text-gold cursor-pointer">
              Komputery stacjonarne
            </li>
            <li className="hover:text-gold cursor-pointer">
              Podzespoły komputerowe
            </li>
            <li className="hover:text-gold cursor-pointer">
              Drukarki i skanery
            </li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-1 text-white">AGD</h4>
          <ul className="space-y-1">
            <li className="hover:text-gold cursor-pointer">Lodówki</li>
            <li className="hover:text-gold cursor-pointer">Pralki</li>
            <li className="hover:text-gold cursor-pointer">
              Suszarki do ubrań
            </li>
            <li className="hover:text-gold cursor-pointer">
              Kuchnie wolnostojące
            </li>
          </ul>
        </div>
      </div>

      {/* Kolumna 4 */}
      <div className="space-y-4">
        <div>
          <h4 className="font-semibold mb-1 text-white">
            Telewizory i akcesoria
          </h4>
          <ul className="space-y-1">
            <li className="hover:text-gold cursor-pointer">Telewizory</li>
            <li className="hover:text-gold cursor-pointer">Projektory</li>
            <li className="hover:text-gold cursor-pointer">Słuchawki</li>
            <li className="hover:text-gold cursor-pointer">Audio do domu</li>
            <li className="hover:text-gold cursor-pointer">Kino domowe</li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-1 text-white">AGD do zabudowy</h4>
          <ul className="space-y-1">
            <li className="hover:text-gold cursor-pointer">Płyty grzewcze</li>
            <li className="hover:text-gold cursor-pointer">
              Piekarniki do zabudowy
            </li>
            <li className="hover:text-gold cursor-pointer">
              Zmywarki do zabudowy
            </li>
            <li className="hover:text-gold cursor-pointer">Okapy</li>
          </ul>
        </div>
      </div>

      {/* Kolumna 5 */}
      <div className="space-y-4">
        <div>
          <h4 className="font-semibold mb-1 text-white">Konsole i automaty</h4>
          <ul className="space-y-1">
            <li className="hover:text-gold cursor-pointer">
              Konsole PlayStation 5
            </li>
            <li className="hover:text-gold cursor-pointer">
              Konsole Xbox Series X/S
            </li>
            <li className="hover:text-gold cursor-pointer">
              Konsole PlayStation 4
            </li>
            <li className="hover:text-gold cursor-pointer">Konsole Xbox One</li>
            <li className="hover:text-gold cursor-pointer">
              Konsole Nintendo Switch
            </li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-1 text-white">Fotografia</h4>
          <ul className="space-y-1">
            <li className="hover:text-gold cursor-pointer">Aparaty cyfrowe</li>
            <li className="hover:text-gold cursor-pointer">Obiektywy</li>
            <li className="hover:text-gold cursor-pointer">
              Akcesoria fotograficzne
            </li>
            <li className="hover:text-gold cursor-pointer">
              Aparaty natychmiastowe (Instax, Polaroid)
            </li>
          </ul>
        </div>
      </div>

      {/* Dół (opcjonalny pasek) */}
      <div className="col-span-5 border-t border-gray-700 pt-4 flex flex-wrap justify-between text-gray-400 text-sm gap-4">
        <div>
          <h4 className="font-semibold mb-1 text-white">Nowości</h4>
          <ul>
            <li className="hover:text-gold cursor-pointer">iPhone 16</li>
            <li className="hover:text-gold cursor-pointer">
              iPhone 16 Pro Max
            </li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-1 text-white">Okazje</h4>
          <ul>
            <li className="hover:text-gold cursor-pointer">Ekspresy do kawy</li>
            <li className="hover:text-gold cursor-pointer">Karty graficzne</li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-1 text-white">Trendy</h4>
          <ul>
            <li className="hover:text-gold cursor-pointer">
              Oczyszczacze powietrza
            </li>
            <li className="hover:text-gold cursor-pointer">Monitory</li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-1 text-white">Markowe sklepy</h4>
          <div className="flex gap-2 mt-1 items-center">
            <Image
              width={100}
              height={100}
              src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/29/Xiaomi_logo.svg/1024px-Xiaomi_logo.svg.png"
              alt="mi"
              className="h-5"
            />
            <span className="font-bold hover:text-gold cursor-pointer">
              Samsung
            </span>
            <span className="font-bold hover:text-gold cursor-pointer">
              Tefal
            </span>
            <span className="font-bold hover:text-gold cursor-pointer">HP</span>
          </div>
        </div>
      </div>
    </div>
  );
}
