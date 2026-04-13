import { Button } from "@/components/ui/button";
import { TextField } from "@/components/ui/text-field";
import useCrm from "@/hooks/useCrm";
import { emailPattern } from "@/utils/regex";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";

interface SubscribeFormProps {
  isHolder: boolean;
}

const SubscribeForm: React.FC<SubscribeFormProps> = ({ isHolder }) => {
  const [loading, setLoading] = useState(false);

  const {
    handleSubmit,
    register,
    // getFieldState,
    // resetField,
    reset,
    formState: { errors },
  } = useForm<{ email: string }>();
  const { addEmailToCrm } = useCrm();

  const onSubmit = async (data: { email: string }) => {
    if (loading) return;
    try {
      setLoading(true);
      await addEmailToCrm(data.email, isHolder);
      toast("you have been successfully subscribed", {
        type: "success",
      });
      reset();
    } catch (error) {
      toast("Something Went Wrang", {
        type: "error",
      });
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="flex w-full cursor-default  flex-row flex-wrap items-center justify-between gap-4 border-2 border-solid border-grey-2 p-6 md:p-16  lg:gap-0 ">
      <p className="  w-full max-w-full text-3xl font-bold text-white  lg:w-1/2 lg:max-w-[473px] ">
        Join our newsletter to receive the latest updates and promotions.
        <br />
        <p className="mt-2 text-[11px] leading-5 text-white">
          {`By clicking "Subscribe" you agree to the processing of your data and analysis of the newsletter interaction by the Belvedere, for the purpose of sending the newsletter. You can revoke your consent. Further information can be found on `}{" "}
          <Link to="/s/privacy">data protection policy</Link>.
        </p>
      </p>
      <form
        className=" flex w-full flex-wrap  justify-start gap-4  lg:w-1/2 lg:justify-end "
        onSubmit={handleSubmit(onSubmit)}
      >
        <div className="w-full flex-1 sm:max-w-xs">
          <TextField
            placeholder="E-Mail"
            // label="Title"
            align="stretch"
            desc={errors.email?.message}
            status={"default"}
            descAsStatusColor
            {...register("email", {
              required: "This field is required.",
              pattern: {
                value: emailPattern,
                message: "Please enter a valid email address.",
              },
            })}
          />
        </div>
        <Button
          loading={loading}
          className="!h-[46px] !w-full !text-base font-bold  sm:!w-[133px]"
          type="submit"
        >
          Subscribe
        </Button>
      </form>
    </div>
  );
};

export default SubscribeForm;
