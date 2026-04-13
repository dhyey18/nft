import CreditCardIcon from "@/assets/svg/credit-card";
import EthereumIcon from "@/assets/svg/ethereum";
import InfoIcon from "@/assets/svg/info";
import PaypalIcon from "@/assets/svg/paypal";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export type PaymentMethod = "crypto" | "card" | "paypal";

interface Props {
  onCheckout: (m: PaymentMethod) => void;
  onChangeMethod: (m: PaymentMethod) => void;
  setConsent: React.Dispatch<React.SetStateAction<string>>;
  consent: string;
}

const ChooseMethod: React.FC<Props> = ({
  onCheckout,
  consent,
  setConsent,
  onChangeMethod,
}) => {
  const [selectedPayment, setSelectedPayment] = useState<PaymentMethod | "">(
    ""
  );
  const [acceptedTerms, setAcceptedTerms] = useState<boolean>(false);

  const isValid = consent !== "" && selectedPayment && acceptedTerms;

  useEffect(() => {
    if (selectedPayment) {
      setConsent("");
      onChangeMethod(selectedPayment);
    }
  }, [selectedPayment]);

  return (
    <div className="w-full">
      <p className="mt-4 text-txt p-big md:mt-6">
        We offer the following ways to purchase your NFTs:
      </p>
      <div className="mt-4 grid w-full grid-cols-1 gap-6  md:mt-10 md:grid-cols-2">
        <Button
          align={"stretch"}
          className="flex items-center space-x-2"
          variant={selectedPayment === "paypal" ? "accent-outline" : "accent"}
          onClick={() => setSelectedPayment("paypal")}
        >
          <PaypalIcon />
          <span className="text-base font-normal">Paypal</span>
        </Button>
        <Button
          align={"stretch"}
          className="flex items-center space-x-2"
          variant={selectedPayment === "crypto" ? "accent-outline" : "accent"}
          onClick={() => setSelectedPayment("crypto")}
        >
          <EthereumIcon />
          <span className="text-base font-normal">Ethereum</span>
        </Button>
        <Button
          align={"stretch"}
          className="flex items-center space-x-2 md:col-span-2"
          variant={selectedPayment === "card" ? "accent-outline" : "accent"}
          onClick={() => setSelectedPayment("card")}
        >
          <CreditCardIcon />
          <span className="text-base font-normal">Credit card</span>
        </Button>
      </div>
      <div className="w-ful mt-8 flex space-x-2 text-txt md:mt-6">
        <InfoIcon className="flex-shrink-0" />
        <p>
          Please note that there may be a delay in updating your NFT when paying
          by bank or Paypal transfer. The update for NFTs occurs every Friday
        </p>
      </div>
      {selectedPayment ? (
        <div className="mt-6 md:mt-14">
          <p className="text-white p-big">Choose one</p>

          <RadioGroup
            className="mt-4"
            value={consent}
            onValueChange={(e) => setConsent(e)}
          >
            <RadioGroupItem
              value="agree"
              id="agree"
              label={
                <p>
                  I expressly agree to the immediate delivery of my NFT(s) and{" "}
                  <span className=" font-bold">
                    that I have no right to withdraw from the contract.
                  </span>
                </p>
              }
            />
            {selectedPayment !== "crypto" ? (
              <RadioGroupItem
                value="disagree"
                id="disagree"
                label="I wish to retain my right of withdrawal. Therefore, I will receive the NFT only after the expiration of the 14-day withdrawal period."
              />
            ) : null}
          </RadioGroup>
          <div className="mt-8">
            <Checkbox
              label={
                <span>
                  I hereby agree to the{" "}
                  <Link
                    to="/s/tos"
                    target="_blank"
                    className=" text-primary underline"
                  >
                    Terms & Conditions
                  </Link>
                  .
                </span>
              }
              id="agreement"
              checked={acceptedTerms}
              onCheckedChange={() => setAcceptedTerms(!acceptedTerms)}
            />
            <p className="mt-5">
              {" "}
              You find our Data Privacy Notice{" "}
              <Link
                to="/s/privacy"
                target="_blank"
                className=" text-primary underline"
              >
                here
              </Link>{" "}
            </p>
          </div>
        </div>
      ) : null}
      <div className="mt-10 flex w-full">
        <Button
          align="stretch"
          disabled={!isValid}
          onClick={() => {
            if (selectedPayment) {
              onCheckout(selectedPayment);
            }
          }}
        >
          Proceed to checkout
        </Button>
      </div>
    </div>
  );
};

export default ChooseMethod;
