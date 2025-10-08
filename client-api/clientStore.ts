import { createSlice, PayloadAction } from "@reduxjs/toolkit";
export type ProductSearchDataType = {
  productName?: string;
  minPrice?: number;
  maxPrice?: number;
  category?: string;
  ratings?: number[];
};

export interface ClientStoreState {
  //products page
  searchData: ProductSearchDataType;

  //user data
  username: string;
  email: string;
}

const initialState: ClientStoreState = {
  searchData: {},
};

const clientStoreSlice = createSlice({
  name: "clientStore",
  initialState,
  reducers: {
    setSearchData(state, action: PayloadAction<ProductSearchDataType>) {
      state.searchData = cleanSearchData(action.payload);
    },
  },
});

const cleanSearchData = (
  data: ProductSearchDataType
): ProductSearchDataType => {
  const cleaned: ProductSearchDataType = {};

  Object.entries(data).forEach(([key, value]) => {
    if (
      value !== null &&
      value !== undefined &&
      !(typeof value === "string" && value.trim() === "") &&
      !(Array.isArray(value) && value.length === 0)
    ) {
      (cleaned as any)[key] = value;
    }
  });

  return cleaned;
};

export const { setSearchData } = clientStoreSlice.actions;
export default clientStoreSlice;
