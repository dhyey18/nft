import { useUser } from "@/services/user";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { WalletError, WalletStatusCode } from "@/utils/w3a";
import { toast } from "react-toastify";
import { useUI } from "@/services/managed-ui";
import { TextField } from "@/components/ui/text-field";
import { Button } from "@/components/ui/button";

interface Props {}

const BackupShare: React.FC<Props> = () => {
  const {
    wallet: { login },
  } = useUser();
  const [loading, setLoading] = useState(false);
  const { closeModal } = useUI();
  const {
    handleSubmit,
    register,
    getFieldState,
    setError,
    formState: { errors },
  } = useForm<{ backupShare: string }>();
  const onSubmit = async ({ backupShare }: { backupShare: string }) => {
    if (loading) return;
    try {
      setLoading(true);
      await login({ backupShare, type: "restore" });
      closeModal();
    } catch (e) {
      const err = e as WalletError;
      if (err.status === WalletStatusCode.InvalidBackup) {
        setError(
          "backupShare",
          { message: err.message, type: "required" },
          { shouldFocus: true }
        );
      } else if (
        err.status === WalletStatusCode.ThresholdNotMet ||
        err.status === WalletStatusCode.ResetForNoMetadata
      ) {
        console.log("reset needed.");
      } else {
        toast(err.message, {
          type: "error",
        });
      }
      console.error({ err });
    } finally {
      setLoading(false);
    }
  };

  const bsState = getFieldState("backupShare");

  return (
    <div className="mx-auto w-full max-w-lg  overflow-hidden px-1 py-14">
      <h2 className="text-center text-txt">Enter your recovery code</h2>
      <p className="mt-4 text-center">{`We are not able to recover your local factor you need to enter your recovery code.`}</p>
      <form
        className="mt-12 flex w-full flex-col "
        onSubmit={handleSubmit(onSubmit)}
      >
        <TextField
          placeholder="Enter your recovery code"
          label="Recovery code"
          align="stretch"
          desc={errors.backupShare?.message}
          status={
            bsState.invalid
              ? "error"
              : bsState.isDirty && bsState.isTouched
                ? "success"
                : "default"
          }
          descAsStatusColor
          {...register("backupShare", {
            required: "This field is required.",
          })}
        />
        <Button loading={loading} className="mt-4" type="submit">
          Submit
        </Button>
      </form>
    </div>
  );
};

export default BackupShare;
