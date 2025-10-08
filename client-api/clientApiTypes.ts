export type SearchProductsRequest = {
  name: string;
  minPrice: number;
  maxPrice: number;
  category: string;
  ratings: number[];
};

export type SearchProductsResponse = {};

export type SignUpResponse = {
  message: string;
};
export type SignUpRequest = {
  email: string;
  firstName: string;
  lastName: string;
  password: string;
  passwordRepeat: string;
  isPrivacyPolicyAccepted: boolean;
};

export type SignUpConfirmationRequest = {
  userId: string;
  token: string;
};
export type SignUpConfirmationResponse = {};

export type SignInRequest = {
  email: string;
  password: string;
};
export type SignInResponse = { message: string };

export type ResetPasswordResponse = {};
export type ResetPasswordRequest = {
  email: string;
};

export type NewPasswordResponse = {};
export type NewPasswordRequest = {
  newPassword: string;
  newPasswordConfirmation: string;
};

export type SignOutRequest = {};
export type SignOutResponse = {};

export type GetBasketRequest = {};
export type GetBasketResponse = {
  id: number;
  items: {
    id: string;
    name: string;
    quantity: number;
    thumbnail: string;
    provider: string;
    shortDescription: string;
    price: number;
    handle: string;
  }[];
};

export type AddToBasketRequest = {
  productId: number;
  quantity: number;
};
export type AddToBasketResponse = {};

export type RemoveFromBasketRequest = {
  productId: number;
  quantity: number;
};
export type RemoveFromBasketResponse = {};

export type PlaceOrderRequest = {};
export type PlaceOrderResponse = {};

export type AddAddressRequest = UserAddress;
export type AddAddressResponse = {
  message: string[];
};

export type UpdateAddressRequest = UserAddress;
export type UpdateAddressResponse = { message: string[] };

export type RemoveAddressRequest = {
  id: string;
};
export type RemoveAddressResponse = { message: string[] };

export type UpdateBasicPersonalDataRequest = {
  firstName: string;
  lastName: string;
  phoneNumber: string;
};

export type UpdateBasicPersonalDataResponse = {};

export type GetOrdersRequest = {};
export type GetOrdersResponse = {};

export type GetOrderRequest = {};
export type GetOrderResponse = {};

export type GetPersonalDataRequest = {};
export type GetPersonalDataResponse = {
  id: 26;
  firstName: string;
  lastName: string;

  phoneNumber: string;
  addresses: UserAddress[];
};

export type ProviderShippingInfo = {
  addressId?: number;
  lockerNumber?: string;
  deliveryMethod: DeliveryMethod;
};

export type CreateOrderRequest = {
  paymentMethod: PaymentMethod;
  shippingInfoByProvider: Record<string, ProviderShippingInfo>;
};

export type CreateOrderResponse = {
  purchaseId: number;
  paymentId: string;
  checkoutUrl: string;
};

export enum DeliveryMethod {
  HOME = "HOME",
  LOCKER = "LOCKER",
}

export enum PaymentMethod {
  CARD = "CARD",
  PAYPAL = "PAYPAL",
  BANK_TRANSFER = "BANK_TRANSFER",
}

export type UserAddress = {
  id?: number;
  street: string; // Ulica
  number: string; // Numer domu/lokalu
  postalCode: string; // Kod pocztowy
  post: string; // Poczta
  city: string; // Miasto
  commune: string; // Gmina
  district: string; // Powiat
  voivodeship: string; // Województwo
  country: string; // Państwo
  type: string; // Typ adresu (np. domowy, firmowy)
};

export enum RESPONSE_MESSAGE {
  USER_ALREADY_EXISTS = "user-already-exists",
  USER_DOES_NOT_EXISTS = "user-does-not-exists",
  PASSWORDS_DOES_NOT_MATCH = "passwords-does-not-match",
  SOMETHING_WENT_WRONG = "something-went-wrong",
  USER_REGISTERED_SUCCESSFULLY = "user-registered-successfully",
  INVALID_CREDENTIALS = "invalid-credentials",
  SIGNED_IN_SUCCESSFULLY = "signed-in-successfully",
  LOGOUT_SUCCESSFULLY = "logout-successfully",
  NEW_ROLE_SET_SUCCESSFULLY = "new-role-set-successfully",
  IS_AUTHENTICATED = "is-authenticated",
  IS_NOT_AUTHENTICATED = "is-not-authenticated",
}
