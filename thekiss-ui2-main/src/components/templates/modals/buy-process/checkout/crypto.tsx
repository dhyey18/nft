import { Button } from "@/components/ui/button";
import useCrm from "@/hooks/useCrm";
import { buyApi } from "@/services/api/buy";
import { useUI } from "@/services/managed-ui";
import { useUser } from "@/services/user";
import type { GetQuoteResponse } from "@/types/api";
import { withRecaptcha } from "@/utils/recaptcha";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

// import paymentAdapterAbiJson from "@/constants/payment-adapter-abi";

interface Props {
  consent: boolean;
  nr_drops: number;
  isValidatingQuote: boolean;
  referralCode: string;
  quote: GetQuoteResponse | null;
  name: string;
  family: string;
  onValidatePay: () => boolean;
  onSuccess: () => void;
  onVerifyEmail: (action: () => void) => void;
}

const CryptoCheckout: React.FC<Props> = ({
  isValidatingQuote,
  quote,
  referralCode,
  onValidatePay,
  onSuccess,
  onVerifyEmail,
}) => {
  const [loading, setLoading] = useState(false);
  const { addEmailToCrm } = useCrm();

  const {
    service: { payWithCrypto },
  } = useUser();

  const { closeModal, openModal, setModalView } = useUI();

  const onSubmit = async () => {
    if (loading || isValidatingQuote || !onValidatePay()) return;
    try {
      setLoading(true);
      onVerifyEmail(pay);
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (e: any) {
      setLoading(false);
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
  };

  const pay = async (email?: string, isMarketingAllowed?: boolean) => {
    if (loading || isValidatingQuote || !onValidatePay() || !quote) return;

    // Note: balance check removed — blockchain rejects if insufficient ETH
    try {
      setLoading(true);
      const tx_hash = await payWithCrypto(quote);
      if (tx_hash) {
        await withRecaptcha("submitCryptoTxHashAction", (rc_token) =>
          buyApi
            .setPaymentTxHash({
              tx_hash,
              referral_code: referralCode,
              rc_token,
            })
            .fetch()
        )();
        if (email && isMarketingAllowed) {
          await addEmailToCrm(email, true);
        }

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

  return (
    <div className="flex flex-col">
      <form id="payment-form" className="unzerUI form" noValidate={true}>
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
          <div className="field ten wide">
            <div id="card-element-id-expiry" className="unzerInput">
              <div className="field required">
                <div className="unzerUI compact error message">Required</div>
              </div>
            </div>
          </div>
          <div className="field six wide">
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
      <Button
        onClick={onSubmit}
        loading={loading}
        disabled={isValidatingQuote || !quote}
        className="mt-6"
      >
        Pay
      </Button>
    </div>
  );
};

export default CryptoCheckout;
