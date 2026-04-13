import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { TextField } from "@/components/ui/text-field";
import useDedication from "@/hooks/useDedication";
import { useUI } from "@/services/managed-ui";
import { DedicationRequest } from "@/types/api";
import { emailPattern } from "@/utils/regex";
import { Fragment, useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "react-toastify";

interface DedicationFormProps {
  tokenID: number;
}

const DedicationForm: React.FC<DedicationFormProps> = ({ tokenID }) => {
  const [loading, setLoading] = useState(false);
  const { closeModal } = useUI();

  const {
    myTokenSettings,
    tokenDetails,
    setDedication,
    setDedicationSettings,
    setTokenId,
  } = useDedication();
  const {
    handleSubmit,
    register,
    control,
    // getFieldState,
    // resetField,
    setValue,
    watch,
    formState: { errors },
  } = useForm<DedicationRequest>({
    defaultValues: {
      email: "",
      from: "",
      to: "",
      is_public: false,
      message: "",
      title: "",
      first_name: "",
      last_name: "",
      middle_name: "",
      include_in_searches: false,
    },
  });
  useEffect(() => {
    if (tokenID) {
      setTokenId(tokenID);
    }
  }, [tokenID]);

  useEffect(() => {
    if (myTokenSettings) {
      setValue("first_name", myTokenSettings.first_name || "");
      setValue("last_name", myTokenSettings.last_name || "");
      setValue("include_in_searches", myTokenSettings.include_in_searches);
      setValue("middle_name", myTokenSettings.middle_name || "");
      setValue("title", myTokenSettings.title || "");
    }
    if (tokenDetails) {
      const v = tokenDetails?.dedication;
      setValue("from", v.from || "");
      setValue("to", v.to || "");
      setValue("is_public", v.is_public);
      setValue("message", v.message || "");
      setValue("email", v.email || "");
    }
  }, [myTokenSettings, tokenDetails]);

  const isPublic = watch("is_public");
  const showInSearch = watch("include_in_searches");

  const onSubmit = async (data: DedicationRequest) => {
    if (loading) return;
    try {
      setLoading(true);
      if (isPublic && showInSearch) {
        await setDedicationSettings({
          title: data.title,
          first_name: data.first_name,
          last_name: data.last_name,
          middle_name: data.middle_name,
          include_in_searches: data.include_in_searches,
        });
        await setDedication({
          from: data.from,
          to: data.to,
          message: data.message,
          email: data.email,
          is_public: data.is_public,
        });
      } else {
        await setDedication({
          from: data.from,
          to: data.to,
          message: data.message,
          email: data.email,
          is_public: data.is_public,
        });
      }

      toast("Your Dedication Successfully Published", { type: "success" });
      closeModal();
    } catch (error) {
      toast("Something went wrong, please try again", { type: "error" });
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="flex w-full cursor-default flex-col gap-6 px-2 pb-10">
      <p className=" hidden text-3xl font-bold text-white md:flex">
        Public display of ownership and dedication
      </p>

      <form
        className=" flex w-full flex-col gap-6 "
        onSubmit={handleSubmit(onSubmit)}
      >
        <p className=" max-w-[555px] text-white">
          If you consent, your name and/or dedication will be shown online.{" "}
          <br />
          <a href="https://search.thekiss.art/">search.thekiss.art</a>{" "}
        </p>
        <div className="-mt-2 w-full">
          <Controller
            control={control}
            name="is_public"
            render={({ field: { value, onChange, ...field } }) => (
              <Checkbox
                label={
                  <span className="align-top text-sm leading-none">
                    Show my token
                  </span>
                }
                id="show"
                checked={value}
                onCheckedChange={onChange}
                {...field}
              />
            )}
          />
        </div>
        <div className="flex w-full flex-col flex-wrap gap-6 md:flex-row">
          <div className="w-full max-w-sm md:max-w-xs">
            <TextField
              placeholder="your name"
              align="stretch"
              desc={errors.from?.message}
              status={"default"}
              descAsStatusColor
              {...register("from", {
                required: "This field is required.",
              })}
            />
          </div>
          <div className="w-full max-w-sm md:max-w-xs">
            <TextField
              placeholder="name of the recipient"
              align="stretch"
              desc={errors.to?.message}
              status={"default"}
              descAsStatusColor
              {...register("to", {
                required: "This field is required.",
              })}
            />
          </div>
          <div className="w-full max-w-sm md:max-w-xs">
            <TextField
              placeholder="e-mail address of the recipient"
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
        </div>
        <div className="flex w-full flex-wrap gap-6">
          <div className="w-full max-w-sm md:max-w-xs">
            <TextField
              placeholder="Dedication Text"
              align="stretch"
              desc={errors.message?.message}
              status={"default"}
              descAsStatusColor
              {...register("message", {
                required: "This field is required.",
              })}
            />
          </div>
        </div>

        {isPublic && (
          <Fragment>
            <p className=" mt-6 max-w-[600px] text-white">
              If you consent, Show your name &amp; token info on Belvedere
              Museum Public Screen <br />
            </p>
            <div className="-mt-2 w-full">
              <Controller
                control={control}
                name="include_in_searches"
                render={({ field: { value, onChange, ...field } }) => (
                  <Checkbox
                    label={
                      <span className="align-top text-sm leading-none">
                        I am Agree
                      </span>
                    }
                    id="show"
                    checked={value}
                    onCheckedChange={onChange}
                    {...field}
                  />
                )}
              />
            </div>
          </Fragment>
        )}

        {isPublic && showInSearch && (
          <Fragment>
            <div className="flex w-full flex-wrap gap-6">
              <div className="w-full max-w-sm md:max-w-xs">
                <TextField
                  placeholder="Title"
                  // label="Title"
                  align="stretch"
                  desc={errors.title?.message}
                  status={"default"}
                  descAsStatusColor
                  {...register("title", {})}
                />
              </div>
            </div>
            <div className="flex w-full flex-col flex-wrap gap-6 md:flex-row">
              <div className="w-full max-w-sm md:max-w-xs">
                <TextField
                  placeholder="First Name"
                  // label="Title"
                  align="stretch"
                  desc={errors.first_name?.message}
                  status={"default"}
                  descAsStatusColor
                  {...register("first_name", {})}
                />
              </div>
              <div className="w-full max-w-sm md:max-w-xs">
                <TextField
                  placeholder="Middle Name"
                  // label="Title"
                  align="stretch"
                  desc={errors.middle_name?.message}
                  status={"default"}
                  descAsStatusColor
                  {...register("middle_name", {})}
                />
              </div>
              <div className="w-full max-w-sm md:max-w-xs">
                <TextField
                  placeholder="Last Name"
                  // label="Title"
                  align="stretch"
                  desc={errors.last_name?.message}
                  status={"default"}
                  descAsStatusColor
                  {...register("last_name", {})}
                />
              </div>
            </div>
          </Fragment>
        )}

        <Button
          loading={loading}
          className="mt-8 max-w-full !font-bold md:!max-w-[125px]"
          type="submit"
        >
          Dedicate
        </Button>
      </form>
    </div>
  );
};

export default DedicationForm;
