"use client";
/* eslint-disable @typescript-eslint/ban-ts-comment */

import { ReactNode } from "react";
import { Provider } from "react-redux";
import { persistedStore, store } from "../store/store";
// @ts-ignore
import { PersistGate } from "redux-persist/integration/react";

type ProviderReduxProps = {
  children: ReactNode;
};

export function ProviderRedux({ children }: ProviderReduxProps) {
  return (
    <Provider store={store}>
      <PersistGate persistor={persistedStore}>{children}</PersistGate>
    </Provider>
  );
}
