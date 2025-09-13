import Image from "next/image";
import React from "react";

export default function Footer() {
  return (
    <footer className="bg-gray-100 text-gray-700 text-sm mt-12 border-t">
      <div className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6">
        {/* Kolumna 1 */}
        <div>
          <h4 className="font-semibold mb-2">O nas</h4>
          <ul className="space-y-1">
            <li>
              <a href="#" className="hover:underline">
                Informacje o firmie
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                Kariera
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                Aktualności
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                Blog
              </a>
            </li>
          </ul>
        </div>

        {/* Kolumna 2 */}
        <div>
          <h4 className="font-semibold mb-2">Pomoc</h4>
          <ul className="space-y-1">
            <li>
              <a href="#" className="hover:underline">
                Kontakt
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                Reklamacje
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                Zwroty
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                FAQ
              </a>
            </li>
          </ul>
        </div>

        {/* Kolumna 3 */}
        <div>
          <h4 className="font-semibold mb-2">Dla kupujących</h4>
          <ul className="space-y-1">
            <li>
              <a href="#" className="hover:underline">
                Jak kupować
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                Program ochrony kupujących
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                Lista życzeń
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                Promocje
              </a>
            </li>
          </ul>
        </div>

        {/* Kolumna 4 */}
        <div>
          <h4 className="font-semibold mb-2">Dla sprzedających</h4>
          <ul className="space-y-1">
            <li>
              <a href="#" className="hover:underline">
                Sprzedawaj z nami
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                Regulamin sprzedaży
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                Centrum sprzedawcy
              </a>
            </li>
          </ul>
        </div>

        {/* Kolumna 5 */}
        <div>
          <h4 className="font-semibold mb-2">Obserwuj nas</h4>
          <div className="flex gap-3 mt-2">
            <a href="#" aria-label="Facebook" className="hover:opacity-75">
              <Image
                width={100}
                height={100}
                src="https://www.svgrepo.com/show/452196/facebook-1.svg"
                alt="fb"
                className="w-5 h-5"
              />
            </a>
            <a href="#" aria-label="Instagram" className="hover:opacity-75">
              <Image
                width={100}
                height={100}
                src="https://www.svgrepo.com/show/452229/instagram-1.svg"
                alt="ig"
                className="w-5 h-5"
              />
            </a>
            <a href="#" aria-label="Twitter" className="hover:opacity-75">
              <Image
                width={100}
                height={100}
                src="https://www.svgrepo.com/show/452213/twitter-1.svg"
                alt="tw"
                className="w-5 h-5"
              />
            </a>
            <a href="#" aria-label="YouTube" className="hover:opacity-75">
              <Image
                width={100}
                height={100}
                src="https://www.svgrepo.com/show/452260/youtube.svg"
                alt="yt"
                className="w-5 h-5"
              />
            </a>
          </div>
        </div>
      </div>

      {/* Dolny pasek */}
      <div className="border-t text-center py-4 text-xs text-gray-500">
        &copy; {new Date().getFullYear()} TwojaFirma.pl — Wszystkie prawa
        zastrzeżone. Regulamin · Polityka prywatności
      </div>

      <a href="https://www.freepik.com/free-vector/banner-with-geometric-design_1175098.htm#fromView=search&page=1&position=27&uuid=9e409b67-cbc6-45e0-a1a6-6ebff4051345&query=Backdrop+banners">
        Image by timmdesign on Freepik
      </a>

      <a href="https://www.freepik.com/free-vector/stylish-geometrical-business-banners_880672.htm#fromView=search&page=1&position=23&uuid=9e409b67-cbc6-45e0-a1a6-6ebff4051345&query=Backdrop+banners">
        Image by freepik
      </a>

      <a href="https://www.freepik.com/free-vector/abstract-modern-watercolor-style-banners-design-set_2069833.htm#fromView=search&page=1&position=22&uuid=9e409b67-cbc6-45e0-a1a6-6ebff4051345&query=Backdrop+banners">
        Image by Creative_hat on Freepik
      </a>

      <a href="https://www.vecteezy.com/free-vector/banner">
        Banner Vectors by Vecteezy
      </a>
    </footer>
  );
}
