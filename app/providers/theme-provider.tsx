"use client";

import React from "react";
import { GlobalStyle } from "../style/global";
import { defaultTheme } from "../style/theme/default-theme";
import { ThemeProvider } from "styled-components";

type ProviderThemeProps = { children: React.ReactNode };

export function ProviderTheme({ children }: ProviderThemeProps) {
  return (
    <ThemeProvider theme={defaultTheme}>
      {children}
      <GlobalStyle />
    </ThemeProvider>
  );
}
