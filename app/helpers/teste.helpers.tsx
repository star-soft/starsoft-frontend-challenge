/* eslint-disable @typescript-eslint/no-explicit-any */
import { configureStore } from "@reduxjs/toolkit";
import { render } from "@testing-library/react";
import React from "react";
import { Provider } from "react-redux";

import { RootState } from "../store/store";
import { RootReducer } from "../store/reducers/root-reducer";

export const renderWithRedux = (
  component: React.ReactElement,
  {
    preloadedState = {},
    store = configureStore({
      reducer: RootReducer,
      preloadedState: preloadedState as any,
    }),
    ...renderOptions
  }: {
    preloadedState?: Partial<RootState>;
    store?: any;
  },
) => {
  const Wrapper = ({ children }: { children: React.ReactNode }) => {
    return <Provider store={store}>{children}</Provider>;
  };

  return render(component, { wrapper: Wrapper, ...renderOptions });
};
