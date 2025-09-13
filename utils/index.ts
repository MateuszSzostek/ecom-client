import { PROVIDER } from "@/types";

export function getProductProviderDescription(provider: PROVIDER) {
  switch (provider) {
    case PROVIDER.IKONKA:
      return "to hurtownia oferująca szeroki wybór oryginalnych produktów, które zostaną wysłane bezpośrednio z jej magazynu. Dzięki temu masz pewność szybkiej realizacji zamówienia oraz dostępu do asortymentu prosto od sprawdzonego dostawcy.";
    default:
      return "";
  }
}

export function getProductProviderName(provider: PROVIDER) {
  switch (provider) {
    case PROVIDER.IKONKA:
      return "Ikonka";
    default:
      return "";
  }
}
