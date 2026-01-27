import { Button } from "@/app/components/ui/button";
import { formatToFixedNumber } from "@/app/helpers/format-number";
import { Loader } from "lucide-react";
import Image from "next/image";
import { ContentFinished } from "./styles";

type BuyStatus = "loading" | "success" | "default";

type FootherCartProps = {
  productsTotalPrice: number;
  buttonIsDisabled: boolean;
  buyStatus: BuyStatus;
  handleFinishedBuy: () => void;
};

export function FootherCart({
  productsTotalPrice,
  buttonIsDisabled,
  buyStatus,
  handleFinishedBuy,
}: FootherCartProps) {
  return (
    <ContentFinished>
      <div className="content_total">
        <div className="total">Total</div>
        <div className="flex">
          <Image src="/ellipse.png" alt="" width={29} height={29} />
          <p>{formatToFixedNumber(productsTotalPrice)} ETH</p>
        </div>
      </div>
      <Button
        variant="primary"
        onClick={handleFinishedBuy}
        disabled={buttonIsDisabled}
      >
        {buyStatus === "success" ? (
          "COMPRA FINALIZADA!"
        ) : (
          <div className="flex_btn">
            {buyStatus === "loading" && <Loader />} FINALIZAR COMPRA
          </div>
        )}
      </Button>
    </ContentFinished>
  );
}
