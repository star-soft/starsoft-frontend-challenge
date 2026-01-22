"use client";

import React from "react";
import { BaseButton } from "./styles";

type ButtonProps = {
  children: React.ReactNode;
  variant: "primary" | "secondary";
};
export function Button({ children, variant }: ButtonProps) {
  return <BaseButton variant={variant}>{children}</BaseButton>;
}
