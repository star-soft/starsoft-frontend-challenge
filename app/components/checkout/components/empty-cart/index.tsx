import Image from "next/image";
import { Container } from "./styled";
import { Button } from "@/app/components/ui/button";

type EmptyCartProps = {
  CloseModal: () => void;
};

export function EmptyCart({ CloseModal }: EmptyCartProps) {
  return (
    <Container>
      <Image src="/cart-empty.png" alt="" width={160} height={178} />
      <h3>Seu carrinho está vazio.</h3>
      <p> Que tal escolher um produto?</p>
      <Button variant="primary" onClick={CloseModal}>
        Continuar comprando
      </Button>
    </Container>
  );
}
