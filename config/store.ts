import { combineReducers, configureStore } from "@reduxjs/toolkit";
import { setupListeners } from "@reduxjs/toolkit/query";
import storage from "redux-persist/lib/storage";
import {
  persistStore,
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from "redux-persist";
import { clientApi } from "@/client-api/clientApiSlice";
import clientStoreSlice from "@/client-api/clientStore";
import toastStoreSlice from "@/client-api/toastsStore";

//import { createFilter } from "redux-persist-transform-filter"

//const userDataSubsetFilter = createFilter("userSlice", ["userId", "name", "surname"])

const persistConfig = {
  key: "root",
  storage,
  whitelist: ["user", "userReducer", "global"],
  //  transforms: [userDataSubsetFilter],
};

const reducers = combineReducers({
  clientApi: clientApi.reducer,
  clientStore: clientStoreSlice.reducer,
  toastStore: toastStoreSlice.reducer,
});

const persistedReducer = persistReducer(persistConfig, reducers);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }).concat([clientApi.middleware]),
  devTools: process.env.NODE_ENV !== "production",
});

setupListeners(store.dispatch);

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>;
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch;

export const persistor = persistStore(store);
