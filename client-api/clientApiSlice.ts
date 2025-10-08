import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import {
  NewPasswordRequest,
  NewPasswordResponse,
  ResetPasswordRequest,
  ResetPasswordResponse,
  SearchProductsRequest,
  SearchProductsResponse,
  SignInRequest,
  SignInResponse,
  SignUpConfirmationRequest,
  SignUpConfirmationResponse,
  SignUpRequest,
  SignUpResponse,
  GetBasketRequest,
  GetBasketResponse,
  AddToBasketRequest,
  AddToBasketResponse,
  RemoveFromBasketRequest,
  RemoveFromBasketResponse,
  PlaceOrderRequest,
  PlaceOrderResponse,
  AddAddressRequest,
  AddAddressResponse,
  UpdateAddressRequest,
  UpdateAddressResponse,
  RemoveAddressRequest,
  RemoveAddressResponse,
  GetOrdersRequest,
  GetOrdersResponse,
  GetOrderRequest,
  GetOrderResponse,
  GetPersonalDataResponse,
  GetPersonalDataRequest,
  SignOutResponse,
  SignOutRequest,
  UpdateBasicPersonalDataResponse,
  UpdateBasicPersonalDataRequest,
  CreateOrderResponse,
  CreateOrderRequest,
} from "./clientApiTypes";
import { ValidationErrorsResponse } from "@/types";

const BASE_URL = `${process.env.NEXT_PUBLIC_API_URL}/api/`;

//import { baseJwtQuery } from "../../../common/services/auth"

export const clientApi = createApi({
  reducerPath: "clientApi",
  // baseQuery: baseJwtQuery(BASE_AUTH_URL),
  tagTypes: ["Products", "Basket", "Orders", "Addresses", "PersonalData"],
  baseQuery: fetchBaseQuery({
    baseUrl: BASE_URL,
    credentials: "include",
  }),
  endpoints: (builder) => ({
    searchProducts: builder.query<
      SearchProductsResponse,
      SearchProductsRequest
    >({
      query: (payload) => ({
        url: `product/search`,
        method: "GET",
        params: payload,
      }),
      transformResponse: (response: SearchProductsResponse) => response,
      transformErrorResponse: (response: ValidationErrorsResponse) => response,
    }),

    signUp: builder.mutation<SignUpResponse, SignUpRequest>({
      query: ({
        email,
        firstName,
        lastName,
        password,
        passwordRepeat,
        isPrivacyPolicyAccepted,
      }) => ({
        url: `auth/sign-up`,
        method: "POST",
        body: {
          email,
          firstName,
          lastName,
          password,
          passwordRepeat,
          isPrivacyPolicyAccepted,
        },
      }),
      invalidatesTags: ["PersonalData"],
      transformResponse: (response: SignUpResponse) => response,
      transformErrorResponse: (response: ValidationErrorsResponse) => response,
      async onQueryStarted(arg, { dispatch, queryFulfilled }) {
        try {
          console.log(arg);
          const { data } = await queryFulfilled;
          /*
          if ("userId" in data && "sessionToken" in data) {
            dispatch(
              setUserFieldByKey({
                key: "userId",
                value: data.userId,
              })
            );
            dispatch(
              setUserFieldByKey({
                key: "sessionToken",
                value: data.sessionToken,
              })
            );
          }
            */
        } catch (error) {
          console.error(error);
        }
      },
    }),
    signUpConfirmation: builder.mutation<
      SignUpConfirmationResponse,
      SignUpConfirmationRequest
    >({
      query: ({ userId, token }) => ({
        url: `auth/sign-up-confirmation`,
        method: "POST",
        body: { userId },
        headers: {
          authorization: `Bearer ${token}`,
        },
      }),
      transformResponse: (response: SignUpConfirmationResponse) => response,
      transformErrorResponse: (response: ValidationErrorsResponse) =>
        response.data,
    }),

    signIn: builder.mutation<SignInResponse, SignInRequest>({
      query: ({ email, password }) => ({
        url: `auth/sign-in`,
        method: "POST",
        body: { email, password },
      }),
      invalidatesTags: ["PersonalData", "Basket"],
      transformResponse: (response: SignInResponse) => response,
      transformErrorResponse: (response: ValidationErrorsResponse) =>
        response.data,
    }),

    resetPassword: builder.mutation<
      ResetPasswordResponse,
      ResetPasswordRequest
    >({
      query: ({ email }) => ({
        url: `auth/reset-password`,
        method: "POST",
        body: { email },
      }),

      transformResponse: (response: ResetPasswordResponse) => response,
      transformErrorResponse: (response: ValidationErrorsResponse) =>
        response.data,
    }),

    newPassword: builder.mutation<NewPasswordResponse, NewPasswordRequest>({
      query: ({ newPassword, newPasswordConfirmation }) => ({
        url: `auth/new-password`,
        method: "POST",
        body: { newPassword, newPasswordConfirmation },
      }),

      transformResponse: (response: NewPasswordResponse) => response,
      transformErrorResponse: (response: ValidationErrorsResponse) =>
        response.data,
    }),

    signOut: builder.mutation<SignOutResponse, SignOutRequest>({
      query: () => ({
        url: `auth/sign-out`,
        method: "POST",
      }),
      invalidatesTags: ["PersonalData"],
      transformResponse: (response: SignOutResponse) => response,
      transformErrorResponse: (response: ValidationErrorsResponse) =>
        response.data,
    }),

    // === BASKET ===
    getBasket: builder.query<GetBasketResponse, GetBasketRequest>({
      query: () => ({
        url: `basket/`,
        method: "GET",
      }),
      transformResponse: (response: GetBasketResponse) => response,
      transformErrorResponse: (response: ValidationErrorsResponse) => response,
      providesTags: ["Basket"],
    }),

    addToBasket: builder.mutation<AddToBasketResponse, AddToBasketRequest>({
      query: ({ productId, quantity }) => ({
        url: `basket/add-to-basket`,
        method: "POST",
        body: { productId, quantity },
      }),
      transformResponse: (response: AddToBasketResponse) => response,
      transformErrorResponse: (response: ValidationErrorsResponse) => response,
      invalidatesTags: ["Basket"],
    }),

    removeFromBasket: builder.mutation<
      RemoveFromBasketResponse,
      RemoveFromBasketRequest
    >({
      query: (body) => ({
        url: `basket/remove-from-basket`,
        method: "DELETE",
        body: body,
      }),
      transformResponse: (response: RemoveFromBasketResponse) => response,
      transformErrorResponse: (response: ValidationErrorsResponse) => response,
      invalidatesTags: ["Basket"],
    }),

    placeOrder: builder.mutation<PlaceOrderResponse, PlaceOrderRequest>({
      query: ({}) => ({
        url: `orders`,
        method: "POST",
        body: {},
      }),
      transformResponse: (response: PlaceOrderResponse) => response,
      transformErrorResponse: (response: ValidationErrorsResponse) => response,
      invalidatesTags: ["Basket", "Orders"],
    }),

    // === ADDRESSES ===
    addAddress: builder.mutation<AddAddressResponse, AddAddressRequest>({
      query: (address) => ({
        url: `user/address`,
        method: "POST",
        body: address,
      }),
      transformResponse: (response: AddAddressResponse) => response,
      transformErrorResponse: (response: ValidationErrorsResponse) => response,
      invalidatesTags: ["Addresses"],
    }),

    updateAddress: builder.mutation<
      UpdateAddressResponse,
      UpdateAddressRequest
    >({
      query: (body) => ({
        url: `user/address`,
        method: "PUT",
        body: body,
      }),
      transformResponse: (response: UpdateAddressResponse) => response,
      transformErrorResponse: (response: ValidationErrorsResponse) => response,
      invalidatesTags: ["Addresses"],
    }),

    removeAddress: builder.mutation<
      RemoveAddressResponse,
      RemoveAddressRequest
    >({
      query: (id) => ({
        url: `user/address/${id}`,
        method: "DELETE",
      }),
      transformResponse: (response: RemoveAddressResponse) => response,
      transformErrorResponse: (response: ValidationErrorsResponse) => response,
      invalidatesTags: ["Addresses"],
    }),

    updateBasicPersonalData: builder.mutation<
      UpdateBasicPersonalDataResponse,
      UpdateBasicPersonalDataRequest
    >({
      query: (body) => ({
        url: `user/personal`,
        method: "PUT",
        body: body,
      }),
      transformResponse: (response: UpdateBasicPersonalDataResponse) =>
        response,
      transformErrorResponse: (response: ValidationErrorsResponse) => response,
      invalidatesTags: ["Addresses"],
    }),

    // === ORDERS ===
    getOrders: builder.query<GetOrdersResponse, GetOrdersRequest>({
      query: () => ({
        url: `orders`,
        method: "GET",
      }),
      transformResponse: (response: GetOrdersResponse) => response,
      transformErrorResponse: (response: ValidationErrorsResponse) => response,
      providesTags: ["Orders"],
    }),

    getOrder: builder.query<GetOrderResponse, GetOrderRequest>({
      query: ({ id }) => ({
        url: `orders/${id}`,
        method: "GET",
      }),
      transformResponse: (response: GetOrderResponse) => response,
      transformErrorResponse: (response: ValidationErrorsResponse) => response,
      providesTags: ["Orders"],
    }),

    getPersonalData: builder.query<
      GetPersonalDataResponse,
      GetPersonalDataRequest
    >({
      query: () => ({
        url: `user/personal`,
        method: "GET",
      }),
      transformResponse: (response: GetPersonalDataResponse) => response,
      transformErrorResponse: (response: ValidationErrorsResponse) => response,
      providesTags: ["PersonalData", "Addresses"],
    }),

    createPurchase: builder.mutation<CreateOrderResponse, CreateOrderRequest>({
      query: (body) => ({
        url: `purchase/create`,
        method: "POST",
        body,
      }),
      transformResponse: (response: CreateOrderResponse) => response,
      transformErrorResponse: (response: ValidationErrorsResponse) => response,
    }),
  }),
});

export const {
  useLazySearchProductsQuery,
  useSearchProductsQuery,
  useSignUpMutation,
  useSignUpConfirmationMutation,
  useSignInMutation,
  useResetPasswordMutation,
  useNewPasswordMutation,
  useSignOutMutation,

  // BASKET
  useGetBasketQuery,
  useAddToBasketMutation,
  useRemoveFromBasketMutation,
  usePlaceOrderMutation,

  // ADDRESS
  useAddAddressMutation,
  useUpdateAddressMutation,
  useRemoveAddressMutation,

  //PERSONAL
  useUpdateBasicPersonalDataMutation,

  // ORDERS
  useGetOrdersQuery,
  useGetOrderQuery,

  //user
  useGetPersonalDataQuery,

  //PURCHASE
  useCreatePurchaseMutation,
} = clientApi;
