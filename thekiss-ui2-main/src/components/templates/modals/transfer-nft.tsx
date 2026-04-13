import { Button } from "@/components/ui/button";
import { TextField } from "@/components/ui/text-field";
import { useUI } from "@/services/managed-ui";
import { ReactNode, useState } from "react";
import { useForm } from "react-hook-form";
import { useUser } from "@/services/user";

interface Props {
  children?: ReactNode;
}

type Args = [string];

const TransferNft: React.FC<Props> = () => {
  const { modalView, closeModal } = useUI();
  const [loading, setLoading] = useState(false);
  const args = modalView.args as Args;
  const tokenId = args[0];

  const {
    handleSubmit,
    register,
    getFieldState,
    formState: { errors },
  } = useForm<{ tokenId: string; toAddress: string }>({
    defaultValues: { tokenId: tokenId, toAddress: "" },
  });

  const {
    service: { transferToken },
  } = useUser();

  const toAddressState = getFieldState("toAddress");

  const onSubmit = async (data: { tokenId: string; toAddress: string }) => {
    setLoading(true);
    try {
      console.log(data);
      /*const tx_hash = */ await transferToken({
        to_address: data.toAddress,
        token_id: data.tokenId,
      });
      closeModal();
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto w-full max-w-[640px] overflow-hidden p-6 md:p-10">
      <p className=" text-2xl font-bold text-white ">{`Transfer Your NFT`}</p>
      <form
        className="mt-10 flex w-full flex-col gap-10"
        onSubmit={handleSubmit(onSubmit)}
      >
        <TextField
          label=""
          align="stretch"
          placeholder="Enter Your Nft ID"
          desc={errors.tokenId?.message}
          disabled={true}
          status={"success"}
          descAsStatusColor
          {...register("tokenId", {
            required: "This field is required.",
          })}
        />
        <TextField
          label="Wallet Address"
          align="stretch"
          placeholder="Enter Wallet Address"
          desc={errors.toAddress?.message}
          disabled={loading}
          status={
            toAddressState.invalid
              ? "error"
              : toAddressState.isDirty && toAddressState.isTouched
                ? "success"
                : "default"
          }
          descAsStatusColor
          {...register("toAddress", {
            required: "This field is required.",
            minLength: {
              value: 24,
              message: "Please enter a valid address.",
            },
          })}
        />
        <div className="mt-4 flex w-full">
          <Button loading={loading} align={"stretch"} type="submit">
            Transfer
          </Button>
        </div>
      </form>
    </div>
  );
};

export default TransferNft;
