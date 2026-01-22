"use client";

import Image from "next/image";
import { ContainerHeader, ContainerBag } from "./styles";

export function Header() {
  return (
    <ContainerHeader>
      <Image src="/logo.png" alt="" width={101} height={38} />

      <ContainerBag>
        <Image src="/bag.png" alt="" width={33} height={33} />
        <p>0</p>
      </ContainerBag>
    </ContainerHeader>
  );
}
