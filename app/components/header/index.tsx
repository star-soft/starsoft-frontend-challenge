"use client";

import Image from "next/image";
import { ContainerHeader, ContainerBag } from "./styles";
import { useState } from "react";
import { Checkout } from "../checkout";

export function Header() {
  const [open, setIsOpen] = useState(false);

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
