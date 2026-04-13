import { useQuote } from "@/services/api/buy";
import type { PaymentMethod } from "../choose-method";
import { Button } from "@/components/ui/button";
import Spinner from "@/components/ui/spinner";
import { useEffect, useRef, useState } from "react";
import useTimer from "@/hooks/useTimer";
import { humanizeDuration } from "@/utils/format";
import FiatCheckout from "./fiat";
import CryptoCheckout from "./crypto";
import { useSearchParams } from "react-router-dom";
import { TextField } from "@/components/ui/text-field";
import { useUser } from "@/services/user";
import { emailPattern } from "@/utils/regex";
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "react-toastify";
import { withRecaptcha } from "@/utils/recaptcha";
import { userApi } from "@/services/api/user";

interface Props {
  method: PaymentMethod;
  consent: boolean;
  nr_drops: number;
  onBack: () => void;
  onSuccess: () => void;
  needVerifyEmail: boolean;
}

type KycFields = {
  name: string;
  family: string;
};

type MarketingFields = {
  email: string;
  email_verified: boolean;
  email_marketing_allowed: boolean;
};

const Checkout: React.FC<Props> = ({
  method,
  onSuccess,
  consent,
  nr_drops,
  onBack,
  needVerifyEmail,
}) => {
  const { data, now, isValidating, mutate } = useQuote(nr_drops);
  const quote = !isValidating ? data ?? null : null;
  const {
    wallet: { userInfo },
  } = useUser();
  const [params] = useSearchParams();
  const ref = params.get("ref") ?? "";

  const [referralCode, setReferalCode] = useState(ref);
  const [marketingValue, setMarketingValue] = useState<MarketingFields>({
    email: userInfo?.email || "",
    email_marketing_allowed: false,
    email_verified: false,
  });
  const [marketingErrors, setMarketingErrors] =
    useState<Partial<MarketingFields> | null>(null);
  const [kycErrors, setKycErrors] = useState<Partial<KycFields> | null>(null);
  const [kycFields, setKycFields] = useState<KycFields>({
    name: "",
    family: "",
  });

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const kycHandler = ({ currentTarget: { name, value } }: any) => {
    setKycFields((was) => ({ ...was, [name]: value }));
    setKycErrors((was) => ({
      ...(was ? was : {}),
      ...(value.trim() ? { [name as keyof KycFields]: "" } : {}),
    }));
  };

  const kycHasErrors = () => {
    setKycErrors(null);
    const faultyFields = Object.entries(kycFields)
      .filter(([, value]) => !value.trim())
      .map(([name]) => name);

    faultyFields.forEach((name) =>
      setKycErrors((was) => ({
        ...(was ? was : {}),
        [name as keyof KycFields]: "This field is required",
      }))
    );

    return faultyFields.length > 0;
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const marketingHandler = ({ currentTarget: { name, value } }: any) => {
    setMarketingValue((was) => ({ ...was, [name]: value }));
    setMarketingErrors((was) => ({
      ...(was ? was : {}),
      ...(value.trim() ? { [name as keyof KycFields]: "" } : {}),
    }));
  };

  const marketingHasErrors = () => {
    setMarketingErrors(null);
    if (!marketingValue.email.trim().length) {
      setMarketingErrors({ email: "This field is required" });
      return true;
    } else if (!emailPattern.test(marketingValue.email)) {
      setMarketingErrors({ email: "Please enter a valid email address." });
      return true;
    } else {
      return false;
    }
  };

  const timeRef = useRef<HTMLSpanElement | null>(null);

  const { done } = useTimer(
    (t) => {
      if (timeRef.current) timeRef.current.innerHTML = humanizeDuration(t);
    },
    () => {},
    now !== null && quote
      ? (quote.valid_until_secs ?? 0) - (now - (quote.generated_at ?? 0))
      : 0,
    500
  );

  useEffect(() => {
    if (done && !!quote) mutate();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [done]);

  const emailVerification = async (
    callBack: (email?: string, email_marketing_allowed?: boolean) => void
  ) => {
    if (needVerifyEmail) {
      try {
        await withRecaptcha("sendEmailVerificationCodeAction", (rc_token) =>
          userApi
            .verifyEmail({
              identity: {
                email: marketingValue.email,
                email_verified: marketingValue.email_verified,
                project_settings: {
                  email_marketing_allowed: `${marketingValue.email_marketing_allowed}`,
                },
              },
              rc_token,
            })
            .fetch()
        )();
        callBack(marketingValue.email, marketingValue.email_marketing_allowed);
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
      } catch (e: any) {
        toast(
          e?.message ??
            e?.error?.message ??
            e?.error ??
            (typeof e === "string" ? e : "Something went wrong"),
          {
            type: "error",
          }
        );
      }
    } else {
      callBack();
    }
  };

  return (
    <div className="flex  w-full flex-col px-1">
      <div className="w-full">
        <p className="mt-4 text-txt p-big md:mt-6">
          Pay with{" "}
          {method === "crypto"
            ? "Ethereum"
            : method === "card"
              ? "Credit Card"
              : "Paypal"}
        </p>
        <div className="mt-4  h-[186px] w-full md:mt-10">
          {!quote ? (
            <div className="flex h-full w-full items-center justify-center space-x-4">
              <Spinner size={"md"} variant={"primary"} />{" "}
              <span> Fetching price qoute</span>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex w-full items-center justify-between border-b border-b-grey-4 pb-4">
                <p className="!leading-none p-big">Number of pieces:</p>
                <p className=" leading-none">
                  {nr_drops} of {quote.whitelisted_nr_tokens}
                </p>
              </div>
              <div className="flex w-full items-center justify-between border-b border-b-grey-4 pb-4">
                <p className="!leading-none p-big">Price per piece:</p>
                <p className=" leading-none">
                  {method === "crypto"
                    ? quote.crypto_price_per_drop + " " + quote.crypto_currency
                    : quote.fiat_price_per_drop + " " + quote.fiat_currency}
                </p>
              </div>
              <div className="flex w-full items-center justify-between border-b border-b-grey-4 pb-4">
                <h5 className="text-xl font-bold leading-none ">
                  Total Price:
                </h5>
                <p className="leading-none p-big">
                  {method === "crypto"
                    ? quote.crypto.total_price_in_crypto +
                      " " +
                      quote.crypto_currency
                    : quote.fiat.total_price_in_fiat +
                      " " +
                      quote.fiat_currency}
                </p>
              </div>
              <div>
                {/* <p className="text-sm">
                  Time to update price quote: <span ref={timeRef}></span>
                </p> */}
              </div>
            </div>
          )}
        </div>
        <div className="mt-6 grid w-full grid-cols-1 gap-4 md:grid-cols-2">
          <TextField
            name="name"
            placeholder="First name"
            value={kycFields.name}
            onChange={kycHandler}
            desc={kycErrors?.name}
            descAsStatusColor
            status={
              kycErrors?.name
                ? "error"
                : kycFields.name.trim()
                  ? "success"
                  : "default"
            }
            align="stretch"
          />
          <TextField
            name="family"
            placeholder="Last name"
            value={kycFields.family}
            onChange={kycHandler}
            descAsStatusColor
            desc={kycErrors?.family}
            status={
              kycErrors?.family
                ? "error"
                : kycFields.family.trim()
                  ? "success"
                  : "default"
            }
            align="stretch"
          />

          {needVerifyEmail ? (
            <div className="flex flex-col gap-4 md:col-span-2">
              <TextField
                readOnly={!needVerifyEmail}
                name="email"
                placeholder="Email"
                value={marketingValue.email}
                onChange={marketingHandler}
                descAsStatusColor
                desc={marketingErrors?.email}
                status={
                  marketingErrors?.email ||
                  (marketingValue.email.trim() &&
                    !emailPattern.test(marketingValue.email))
                    ? "error"
                    : marketingValue.email.trim()
                      ? "success"
                      : "default"
                }
                align="stretch"
              />

              <Checkbox
                label={
                  <span className="align-top text-sm leading-none">
                    I hereby agree to receiving information about products and
                    services from the Belvedere. You may withdraw your consent
                    at any time by sending an e-mail to{" "}
                    <a
                      target="_blank"
                      rel="noreferrer"
                      href="mailto:thekiss@belvedere.at"
                      className=" font-bold"
                    >
                      “thekiss@belvedere.at”
                    </a>
                    . Such withdrawal has no effect on the processing of
                    personal data based on consent prior to you withdrawal. For
                    more information, please see our privacy policy
                  </span>
                }
                id="agreement"
                checked={marketingValue.email_marketing_allowed}
                onCheckedChange={() =>
                  setMarketingValue({
                    ...marketingValue,
                    email_marketing_allowed:
                      !marketingValue.email_marketing_allowed,
                  })
                }
              />
            </div>
          ) : null}

          <div className="flex md:col-span-2">
            <TextField
              placeholder="Referral code"
              value={referralCode}
              onChange={(e) => setReferalCode(e.target.value)}
              align="stretch"
            />
          </div>
        </div>
        {method === "crypto" ? (
          <CryptoCheckout
            isValidatingQuote={isValidating}
            consent={consent}
            nr_drops={nr_drops}
            quote={quote}
            family={kycFields.family}
            name={kycFields.name}
            referralCode={referralCode}
            onValidatePay={() =>
              needVerifyEmail
                ? !kycHasErrors() && !marketingHasErrors()
                : !kycHasErrors()
            }
            onSuccess={onSuccess}
            onVerifyEmail={(action: () => void) => emailVerification(action)}
          />
        ) : (
          <FiatCheckout
            isValidatingQuote={isValidating}
            consent={consent}
            method={method}
            nr_drops={nr_drops}
            family={kycFields.family}
            name={kycFields.name}
            referralCode={referralCode}
            onValidatePay={() =>
              needVerifyEmail
                ? !kycHasErrors() && !marketingHasErrors()
                : !kycHasErrors()
            }
            onSuccess={onSuccess}
            onVerifyEmail={(action: () => void) => emailVerification(action)}
          />
        )}
      </div>

      <Button
        variant={"outline"}
        onClick={onBack}
        type="button"
        className="mt-4"
      >
        Change payment method
      </Button>
    </div>
  );
};

export default Checkout;
