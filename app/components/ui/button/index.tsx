"use client";

import React from "react";
import { BaseButton } from "./styles";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant: "primary" | "secondary";
};

export function Button({ children, variant, ...rest }: ButtonProps) {
  return (
    <BaseButton {...rest} variant={variant}>
      {children}
    </BaseButton>
  );
}
