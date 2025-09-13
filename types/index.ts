export type Product = {
  id: string;
  name: string;
  description: string;
  shortDescription: string;
  provider: PROVIDER;
  nettPrice: string;
  providerNettoPrice: number;
  margin: string;
  vat: number;
  netProfit: number;
  suggesterDetailPrice: number;
  code: string;
  tooBigForParcelLocker: boolean;
  deliveryTime: string;
  nextDelivery: string;
  length: string;
  height: string;
  weight: string;
  amountInBox: number;
  state: number;
  linkToInstruction: string;
  linkToPictures: string;
  volume: string;
  categories: string[];
  tags: string[];
  pictures: string[];
  pendingUpdates: string[];
  priceChanged: boolean;
  categoryMissing: boolean;
  price: number;
  handle: string;
};

export enum PROVIDER {
  IKONKA = "IKONKA",
}
