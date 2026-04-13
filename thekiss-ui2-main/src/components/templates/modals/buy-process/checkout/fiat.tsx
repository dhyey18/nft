import { useEffect, useRef, useState } from "react";
import type { PaymentMethod } from "../choose-method";
import { Button } from "@/components/ui/button";
import { toast } from "react-toastify";
import { buyApi } from "@/services/api/buy";
import { withRecaptcha } from "@/utils/recaptcha";
import useCrm from "@/hooks/useCrm";

interface Props {
  method: Exclude<PaymentMethod, "crypto">;
  consent: boolean;
  nr_drops: number;
  referralCode: string;
  name: string;
  family: string;
  isValidatingQuote: boolean;
  onValidatePay: () => boolean;
  onSuccess: () => void;
  onVerifyEmail: (action: () => void) => void;
}

const FiatCheckout: React.FC<Props> = ({
  method,
  consent,
  isValidatingQuote,
  name,
  family,
  referralCode,
  onValidatePay,
  onSuccess,
  onVerifyEmail,
}) => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const unzerRef = useRef<any>(null);
  const { addEmailToCrm } = useCrm();

  const [loading, setLoading] = useState(false);

  const onSubmit = () => {
    if (loading || isValidatingQuote || !onValidatePay()) return;
    try {
      setLoading(true);
      onVerifyEmail(pay);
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
      setLoading(false);
    }
  };

  const pay = async (email?: string, isMarketingAllowed?: boolean) => {
    if (loading || isValidatingQuote || !onValidatePay()) return;

    try {
      const result = await unzerRef.current.createResource();

      const resp = await withRecaptcha("payFiatAction", (rc_token) =>
        buyApi
          .setPaymentId({
            payment_method_id: result.id,
            method: result.method,
            first_name: name,
            last_name: family,
            referral_code: referralCode,
            rr_agreed: consent ? "yes" : "no",
            rc_token,
            details: {
              card: result.number,
              brand: result.brand,
            },
          })
          .fetch()
      )();
      if (email && isMarketingAllowed) {
        await addEmailToCrm(email, true);
      }
      if (resp.results.redirect_url) {
        window.location.href = resp.results.redirect_url;
      } else {
        onSuccess();
      }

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
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!unzerRef.current) {
      switch (method) {
        case "card":
          unzerRef.current = window.unzerInstance.Card();
          unzerRef.current.create("holder", {
            containerId: "card-element-id-holder",
            onlyIframe: false,
            fontSize: "16px",
            fontFamily: "Roboto",
          });
          unzerRef.current.create("number", {
            containerId: "card-element-id-number",
            onlyIframe: false,
            fontSize: "16px",
            fontFamily: "Roboto",
          });
          unzerRef.current.create("expiry", {
            containerId: "card-element-id-expiry",
            onlyIframe: false,
            fontSize: "16px",
            fontFamily: "Roboto",
          });
          unzerRef.current.create("cvc", {
            containerId: "card-element-id-cvc",
            onlyIframe: false,
            fontSize: "16px",
            fontFamily: "Roboto",
          });
          break;
        case "paypal":
          unzerRef.current = window.unzerInstance.Paypal();
          break;

        default:
          break;
      }
    }
  }, [method]);

  const paymentForm = (
    <form id="payment-form" className="unzerUI form " noValidate={true}>
      <div className="field">
        <div id="card-element-id-holder" className="unzerInput">
          <div className="field required">
            <div className="unzerUI compact error message" />
          </div>
        </div>
      </div>
      <div className="field">
        <div id="card-element-id-number" className="unzerInput">
          <div className="field required">
            <div className="unzerUI compact error message" />
          </div>
        </div>
      </div>
      <div className="two fields">
        <div className="field  ">
          <div id="card-element-id-expiry" className="unzerInput">
            <div className="field required">
              <div className="unzerUI compact error message">Required</div>
            </div>
          </div>
        </div>
        <div className="field ">
          <div id="card-element-id-cvc" className="unzerInput">
            <div className="field required">
              <div className="unzerUI compact error message">Required</div>
            </div>
          </div>
        </div>
        <div className="field">
          <div id="paypal-element-email" className="unzerInput">
            <div className="field required">
              <div className="unzerUI compact error message" />
            </div>
          </div>
        </div>
      </div>
      <div id="eps-element" className="unzerInput">
        <div className="field required">
          <div className="unzerUI compact error message" />
        </div>
      </div>
      <p id="error-holder" style={{ color: "#d0021b" }} />
    </form>
  );

  return (
    <div className="flex flex-col ">
      {method === "card" ? (
        <div className="mt-6 flex w-full flex-col bg-white p-4">
          {paymentForm}
        </div>
      ) : (
        paymentForm
      )}
      <Button
        onClick={onSubmit}
        loading={loading}
        disabled={isValidatingQuote}
        className="mt-6"
      >
        Pay
      </Button>
    </div>
  );
};

export default FiatCheckout;
