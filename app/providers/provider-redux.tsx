"use client";
import { ReactNode } from "react";
import { Provider } from "react-redux";
import { store } from "../store/store";

type ProviderReduxProps = {
  children: ReactNode;
};

export function ProviderRedux({ children }: ProviderReduxProps) {
  return <Provider store={store}>{children}</Provider>;
}
