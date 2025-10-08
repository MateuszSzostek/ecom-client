import { SerializedError } from "@reduxjs/toolkit";
import { FetchBaseQueryError } from "@reduxjs/toolkit/query/react";

export type Errors = {
  errors: {
    id: string;
    message: string[];
  }[];
  message: string;
  status: string;
};

export type ResponseMessage = {
  field: string;
  messageCode: string;
};

export type Response<T> =
  | { data: T }
  | { error: FetchBaseQueryError | SerializedError | ValidationErrorsResponse };

export type ValidationErrorsResponse =
  | ResponseCatchErrorData
  | FetchBaseQueryError;

export type ResponseCatchErrorData = {
  data: {
    error: string;
    message: string[];
    statusCode: number;
  };
  status: number;
};

export type ParsedValidationErrors = {
  [key: string]: string;
};
export type SelectOptions = {
  value: string;
  label: string;
}[];

export type PaginatedItems<T> = {
  totalPages: number;
  currentPage: number;
  hasNext: boolean;
  hasPrevious: boolean;
  items: T[];
};

export type PagerData = {
  currentPage: number;
  hasNext: boolean;
  hasPrevious: boolean;
  totalPages: number;
  totalElements: number;
};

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
