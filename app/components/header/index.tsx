"use client";

import Image from "next/image";
import { ContainerHeader, ContainerBag } from "./styles";
import { useState } from "react";
import { Checkout } from "../checkout";
import { useAppSelector } from "@/app/hooks/redux";

export function Header() {
  const [open, setIsOpen] = useState(false);
  const teste = useAppSelector((state) => state.cartReducer);
  console.log(teste);

  return (
    <ContainerHeader>
      <Image src="/logo.png" alt="" width={101} height={38} />

      <ContainerBag>
        <Image src="/bag.png" alt="" width={33} height={33} />
        <button onClick={() => setIsOpen(!open)}>0</button>
      </ContainerBag>

      {open && <Checkout CloseModal={() => setIsOpen(false)} />}
    </ContainerHeader>
  );
}
