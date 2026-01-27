/* eslint-disable @typescript-eslint/ban-ts-comment */
import { createStore } from "redux";
import { RootReducer } from "./reducers/root-reducer";
// @ts-ignore
import persistStore from "redux-persist/es/persistStore";
// @ts-ignore
import persistReducer from "redux-persist/es/persistReducer";
// @ts-ignore
import storage from "redux-persist/lib/storage";

const persistConfig = {
  key: "@starsoft",
  storage,
  whiteList: ["cartReducer"],
};

const persistedReducer: typeof RootReducer = persistReducer(
  persistConfig,
  RootReducer,
);

export const store = createStore(persistedReducer);

export const persistedStore = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
