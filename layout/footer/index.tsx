//import { listCategories } from "@lib/data/categories"
//import { listCollections } from "@lib/data/collections"
//import { Text, clx } from "@medusajs/ui"

//import LocalizedClientLink from "@modules/common/components/localized-client-link"
//import MedusaCTA from "@modules/layout/components/medusa-cta"

export default async function Footer() {
  // const { collections } = await listCollections({
  //  fields: "*products",
  //  })
  //  const productCategories = await listCategories()

  return (
    <>
      {/*
<footer className="border-t border-ui-border-base w-full">
        <div className="content-container flex flex-col w-full">
          <div className="flex flex-col gap-y-6 xsmall:flex-row items-start justify-between py-40">
            <div>
              <LocalizedClientLink
                href="/"
                className="txt-compact-xlarge-plus text-ui-fg-subtle hover:text-ui-fg-base uppercase"
              >
                Medusa Store
              </LocalizedClientLink>
            </div>
            <div className="text-small-regular gap-10 md:gap-x-16 grid grid-cols-2 sm:grid-cols-3">
              {productCategories && productCategories?.length > 0 && (
                <div className="flex flex-col gap-y-2">
                  <span className="txt-small-plus txt-ui-fg-base">
                    Categories
                  </span>
                  <ul
                    className="grid grid-cols-1 gap-2"
                    data-testid="footer-categories"
                  >
                    {productCategories?.slice(0, 6).map((c) => {
                      if (c.parent_category) {
                        return
                      }

                      const children =
                        c.category_children?.map((child) => ({
                          name: child.name,
                          handle: child.handle,
                          id: child.id,
                        })) || null

                      return (
                        <li
                          className="flex flex-col gap-2 text-ui-fg-subtle txt-small"
                          key={c.id}
                        >
                          <LocalizedClientLink
                            className={clx(
                              "hover:text-ui-fg-base",
                              children && "txt-small-plus"
                            )}
                            href={`/categories/${c.handle}`}
                            data-testid="category-link"
                          >
                            {c.name}
                          </LocalizedClientLink>
                          {children && (
                            <ul className="grid grid-cols-1 ml-3 gap-2">
                              {children &&
                                children.map((child) => (
                                  <li key={child.id}>
                                    <LocalizedClientLink
                                      className="hover:text-ui-fg-base"
                                      href={`/categories/${child.handle}`}
                                      data-testid="category-link"
                                    >
                                      {child.name}
                                    </LocalizedClientLink>
                                  </li>
                                ))}
                            </ul>
                          )}
                        </li>
                      )
                    })}
                  </ul>
                </div>
              )}
              {collections && collections.length > 0 && (
                <div className="flex flex-col gap-y-2">
                  <span className="txt-small-plus txt-ui-fg-base">
                    Collections
                  </span>
                  <ul
                    className={clx(
                      "grid grid-cols-1 gap-2 text-ui-fg-subtle txt-small",
                      {
                        "grid-cols-2": (collections?.length || 0) > 3,
                      }
                    )}
                  >
                    {collections?.slice(0, 6).map((c) => (
                      <li key={c.id}>
                        <LocalizedClientLink
                          className="hover:text-ui-fg-base"
                          href={`/collections/${c.handle}`}
                        >
                          {c.title}
                        </LocalizedClientLink>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              <div className="flex flex-col gap-y-2">
                <span className="txt-small-plus txt-ui-fg-base">Medusa</span>
                <ul className="grid grid-cols-1 gap-y-2 text-ui-fg-subtle txt-small">
                  <li>
                    <a
                      href="https://github.com/medusajs"
                      target="_blank"
                      rel="noreferrer"
                      className="hover:text-ui-fg-base"
                    >
                      GitHub
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://docs.medusajs.com"
                      target="_blank"
                      rel="noreferrer"
                      className="hover:text-ui-fg-base"
                    >
                      Documentation
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://github.com/medusajs/nextjs-starter-medusa"
                      target="_blank"
                      rel="noreferrer"
                      className="hover:text-ui-fg-base"
                    >
                      Source code
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
       
 <div className="flex w-full mb-16 justify-between text-ui-fg-muted">
            <Text className="txt-compact-small">
              © {new Date().getFullYear()} Medusa Store. All rights reserved.
            </Text>
            <MedusaCTA />
          </div>
           
        </div>
      </footer>
      */}

      <footer className="bg-gray-800 text-gray-300 text-sm mt-12 border-t border-gray-700">
        <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-8">
          {/* Kolumna 1 */}
          <div>
            <h4 className="font-semibold mb-3 text-gold">O nas</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="hover:underline hover:text-gold">
                  Informacje o firmie
                </a>
              </li>
              <li>
                <a href="#" className="hover:underline hover:text-gold">
                  Kariera
                </a>
              </li>
              <li>
                <a href="#" className="hover:underline hover:text-gold">
                  Aktualności
                </a>
              </li>
              <li>
                <a href="#" className="hover:underline hover:text-gold">
                  Blog
                </a>
              </li>
            </ul>
          </div>

          {/* Kolumna 2 */}
          <div>
            <h4 className="font-semibold mb-3 text-gold">Pomoc</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="hover:underline hover:text-gold">
                  Kontakt
                </a>
              </li>
              <li>
                <a href="#" className="hover:underline hover:text-gold">
                  Reklamacje
                </a>
              </li>
              <li>
                <a href="#" className="hover:underline hover:text-gold">
                  Zwroty
                </a>
              </li>
              <li>
                <a href="#" className="hover:underline hover:text-gold">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Kolumna 3 */}
          <div>
            <h4 className="font-semibold mb-3 text-gold">Dla kupujących</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="hover:underline hover:text-gold">
                  Jak kupować
                </a>
              </li>
              <li>
                <a href="#" className="hover:underline hover:text-gold">
                  Program ochrony kupujących
                </a>
              </li>
              <li>
                <a href="#" className="hover:underline hover:text-gold">
                  Lista życzeń
                </a>
              </li>
              <li>
                <a href="#" className="hover:underline hover:text-gold">
                  Promocje
                </a>
              </li>
            </ul>
          </div>

          {/* Kolumna 4 */}
          <div>
            <h4 className="font-semibold mb-3 text-gold">Dla sprzedających</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="hover:underline hover:text-gold">
                  Sprzedawaj z nami
                </a>
              </li>
              <li>
                <a href="#" className="hover:underline hover:text-gold">
                  Regulamin sprzedaży
                </a>
              </li>
              <li>
                <a href="#" className="hover:underline hover:text-gold">
                  Centrum sprzedawcy
                </a>
              </li>
            </ul>
          </div>

          {/* Kolumna 5 */}
          <div>
            <h4 className="font-semibold mb-3 text-gold">Obserwuj nas</h4>
            <div className="flex gap-4 mt-3">
              <a href="#" aria-label="Facebook" className="hover:opacity-75">
                <img
                  src="https://www.svgrepo.com/show/452196/facebook-1.svg"
                  alt="fb"
                  className="w-5 h-5 invert"
                />
              </a>
              <a href="#" aria-label="Instagram" className="hover:opacity-75">
                <img
                  src="https://www.svgrepo.com/show/452229/instagram-1.svg"
                  alt="ig"
                  className="w-5 h-5 invert"
                />
              </a>
              <a href="#" aria-label="Twitter" className="hover:opacity-75">
                <img
                  src="https://www.svgrepo.com/show/452213/twitter-1.svg"
                  alt="tw"
                  className="w-5 h-5 invert"
                />
              </a>
              <a href="#" aria-label="YouTube" className="hover:opacity-75">
                <img
                  src="https://www.svgrepo.com/show/452260/youtube.svg"
                  alt="yt"
                  className="w-5 h-5 invert"
                />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 text-center py-5 text-xs text-gray-400">
          &copy; {new Date().getFullYear()} Shopeo.pl — Wszystkie prawa
          zastrzeżone. Regulamin · Polityka prywatności
        </div>
      </footer>
    </>
  );
}
