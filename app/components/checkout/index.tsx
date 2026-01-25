import Image from "next/image";
import {
  Cart,
  ContainerCheckout,
  ContanerCards,
  ContentFinished,
} from "./styles";
import { Button } from "../ui/button";

type CheckouProps = {
  CloseModal: () => void;
};

export function Checkout({ CloseModal }: CheckouProps) {
  return (
    <ContainerCheckout>
      <div className="content">
        <div className="header">
          <button onClick={CloseModal} className="circle">
            <svg
              width="34"
              height="34"
              viewBox="0 0 34 34"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M5.90283 17.0479H26.7362"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M14.3054 25.4149L5.90259 17.0482L14.3054 8.68018"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </button>
          <div className="text">Mochila de Compras</div>
        </div>

        <ContanerCards>
          <Cart>
            <div className="content">
              <div className="image">
                <Image
                  src="https://softstar.s3.amazonaws.com/items/backpack.png"
                  alt=""
                  width={139}
                  height={139}
                />
              </div>
              <div className="content_info">
                <h3 className="title">title</h3>
                <p className="description">
                  Uma lâmina curva, afiada como o olhar de um predador, forjada
                  por habilidosos artesãos orientais. Ideal para ataques
                  furtivos e cortes precisos em combate corpo a corpo.
                </p>
                <div className="price">
                  <Image src="/ellipse.png" alt="" width={29} height={29} />
                  <strong>12 ETH</strong>
                </div>

                <div className="foother">
                  <div className="content_buttons">
                    <button>-</button>
                    <strong>0</strong>
                    <button>+</button>
                  </div>

                  <button className="trash">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      className=""
                    >
                      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
                      <path d="M3 6h18" />
                      <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </Cart>
          <Cart>
            <div className="content">
              <div className="image">
                <Image
                  src="https://softstar.s3.amazonaws.com/items/backpack.png"
                  alt=""
                  width={139}
                  height={139}
                />
              </div>
              <div className="content_info">
                <h3 className="title">title</h3>
                <p className="description">
                  Uma lâmina curva, afiada como o olhar de um predador, forjada
                  por habilidosos artesãos orientais. Ideal para ataques
                  furtivos e cortes precisos em combate corpo a corpo.
                </p>
                <div className="price">
                  <Image src="/ellipse.png" alt="" width={29} height={29} />
                  <strong>12 ETH</strong>
                </div>

                <div className="foother">
                  <div className="content_buttons">
                    <button>-</button>
                    <strong>0</strong>
                    <button>+</button>
                  </div>

                  <button className="trash">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      className=""
                    >
                      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
                      <path d="M3 6h18" />
                      <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </Cart>

          <ContentFinished>
            <div className="content_total">
              <div className="total">Total</div>
              <div className="flex">
                <Image src="/ellipse.png" alt="" width={29} height={29} />
                <p>12 ETH</p>
              </div>
            </div>

            <Button variant="primary">FINALIZAR COMPRA</Button>
          </ContentFinished>
        </ContanerCards>
      </div>
    </ContainerCheckout>
  );
}
