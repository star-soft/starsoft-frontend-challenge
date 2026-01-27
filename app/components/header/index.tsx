"use client";

import Image from "next/image";
import { ContainerHeader, ContainerBag } from "./styles";
import { useState } from "react";
import { Checkout } from "../checkout";
import { useAppSelector } from "@/app/hooks/redux";
import { AnimatePresence } from "motion/react";

export function Header() {
  const [open, setIsOpen] = useState(false);
  const { cart } = useAppSelector((state) => state.cartReducer);

  return (
    <ContainerHeader>
      <Image src="/logo.png" alt="" width={101} height={38} />

      <ContainerBag>
        <button onClick={() => setIsOpen(!open)}>
          <Image src="/bag.png" alt="" width={33} height={33} />
        </button>
        <p>{cart.length}</p>
      </ContainerBag>

      <AnimatePresence>
        {open && (
          <Checkout key="checkout" CloseModal={() => setIsOpen(false)} />
        )}
      </AnimatePresence>
    </ContainerHeader>
  );
}
