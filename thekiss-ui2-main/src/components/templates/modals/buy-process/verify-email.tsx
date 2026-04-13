import type {
  SetUserEmailRequest,
  VerifyVerificationCodeData,
} from "@/types/api";

import { Button } from "@/components/ui/button";
import { TextField } from "@/components/ui/text-field";
import { emailPattern } from "@/utils/regex";
import { useRef, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { userApi } from "@/services/api/user";
import { authApi } from "@/services/api/auth";
import { withRecaptcha } from "@/utils/recaptcha";
import { Checkbox } from "@/components/ui/checkbox";
import { Link } from "react-router-dom";
import useTimer from "@/hooks/useTimer";
import { humanizeDuration } from "@/utils/format";
import Spinner from "@/components/ui/spinner";

interface Props {
  onDone: () => Promise<void>;
}
interface RetryProps {
  emailVerificationRetryDue: number;
  onDone: () => void;
}

type EmaiVerificationRequest = SetUserEmailRequest & VerifyVerificationCodeData;

const RetryTimer: React.FC<RetryProps> = ({
  onDone,
  emailVerificationRetryDue,
}) => {
  const timeRef = useRef<HTMLSpanElement | null>(null);
  useTimer(
    (t) => {
      if (timeRef.current) timeRef.current.innerHTML = humanizeDuration(t);
    },
    onDone,
    emailVerificationRetryDue,
    1000
  );

  return (
    <div className="h-full min-w-[5rem] py-2">
      <div className="flex h-full w-full min-w-[5rem] items-center justify-center rounded-full bg-background px-4 align-middle leading-none text-txt">
        <span ref={timeRef} className="text-sm font-medium leading-none"></span>
      </div>
    </div>
  );
};

const VerifyEmail: React.FC<Props> = ({ onDone }) => {
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [emailVerificationRetryDue, setEmailVerificationRetryDue] = useState<
    number | null
  >(null);
  const [done, setDone] = useState(false);

  const [timerDone, setTimerDone] = useState(false);
  const {
    handleSubmit,
    register,
    control,
    getFieldState,
    resetField,
    formState: { errors },
  } = useForm<EmaiVerificationRequest>();

  const sendVerificationCode = async () => {
    const res = await withRecaptcha(
      "sendEmailVerificationCodeAction",
      (rc_token) => authApi.sendVerificationCode({ rc_token }).fetch()
    )();
    setTimerDone(false);
    setEmailVerificationRetryDue(res.retry_after_sec ?? 0);
  };

  const onResend = async () => {
    try {
      if (loading || resending) return;
      setResending(true);
      await sendVerificationCode();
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
      setResending(false);
    }
  };

  const onSubmit = async (data: EmaiVerificationRequest) => {
    if (loading) return;

    try {
      setLoading(true);
      if (emailVerificationRetryDue === null) {
        await userApi.setEmail({ email: data.email }).fetch();
        await sendVerificationCode();
      } else {
        await withRecaptcha("verifyEmailVerificationCodeAction", (rc_token) =>
          authApi
            .verifyVerificationCode({
              rc_token,
              code: data.code,
              isEmailMarketingAllowed: data.isEmailMarketingAllowed,
            })
            .fetch()
        )();

        setDone(true);
      }
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (e: any) {
      console.log({ e });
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

  const emailState = getFieldState("email");
  const codeState = getFieldState("code");
  if (done)
    return (
      <div className="mx-auto w-full max-w-lg  overflow-hidden px-1 py-14">
        <h2 className="text-center text-txt">Congratulation!</h2>
        <p className="mt-4 text-center">{`Your email has been verfied. Please click Ok to proceed.`}</p>
        <div className="mt-12 flex w-full flex-col">
          <Button
            loading={loading}
            className="mt-8"
            onClick={async () => {
              setLoading(true);
              await onDone();
              setLoading(false);
            }}
          >
            Proceed
          </Button>
        </div>
      </div>
    );

  return (
    <div className="mx-auto w-full max-w-lg  overflow-hidden px-1 py-14">
      <h2 className="text-center text-txt">Verify your email</h2>
      <p className="mt-4 text-center">{`You have not verified your Email yet. Please verify below.`}</p>
      <form
        className="mt-12 flex w-full flex-col "
        onSubmit={handleSubmit(onSubmit)}
      >
        <div className="flex w-full flex-col space-y-6">
          <div className="flex w-full flex-col items-end">
            <TextField
              placeholder="Enter your email"
              label="Email address"
              align="stretch"
              desc={errors.email?.message}
              disabled={!!emailVerificationRetryDue}
              status={
                emailState.invalid
                  ? "error"
                  : emailState.isDirty && emailState.isTouched
                    ? "success"
                    : "default"
              }
              descAsStatusColor
              {...register("email", {
                required: "This field is required.",
                pattern: {
                  value: emailPattern,
                  message: "Invalid email address",
                },
              })}
            />
            {emailVerificationRetryDue ? (
              <div className="mt-4 flex justify-end">
                <button
                  className="text-sm font-medium text-primary "
                  onClick={() => {
                    setEmailVerificationRetryDue(null);
                    setTimerDone(true);
                    resetField("code");
                    resetField("isEmailMarketingAllowed");
                  }}
                >
                  Change Email
                </button>
              </div>
            ) : null}
          </div>
          {emailVerificationRetryDue ? (
            <>
              <div className="flex w-full flex-col ">
                <TextField
                  placeholder="Enter confiramtion code"
                  label="Confirmation code"
                  align="stretch"
                  desc={errors.code?.message}
                  className="mt-6"
                  rightIcon={
                    !timerDone ? (
                      <RetryTimer
                        emailVerificationRetryDue={emailVerificationRetryDue}
                        onDone={() => {
                          setTimerDone(true);
                        }}
                      />
                    ) : (
                      <div className="h-full min-w-[5rem] py-2">
                        <button
                          onClick={onResend}
                          disabled={resending}
                          type="button"
                          className="flex h-full items-center  justify-center rounded-full bg-background px-4 text-sm font-medium leading-none text-txt disabled:pointer-events-none"
                        >
                          {resending ? <Spinner size={"sm"} /> : null}
                          <span className={resending ? "invisible" : ""}>
                            Resend
                          </span>
                        </button>
                      </div>
                    )
                  }
                  status={
                    codeState.invalid
                      ? "error"
                      : codeState.isDirty && codeState.isTouched
                        ? "success"
                        : "default"
                  }
                  descAsStatusColor
                  {...register("code", {
                    required: "This field is required.",
                  })}
                />
              </div>

              <Controller
                control={control}
                name="isEmailMarketingAllowed"
                render={({ field: { value, onChange, ...field } }) => (
                  <Checkbox
                    label={
                      <span className="align-top text-sm leading-none">
                        I hereby agree to receiving information about products
                        and services from the Belvedere Museum. You may withdraw
                        your consent at any time by sending an e-mail to
                        “thekiss@belvedere.at”. Such withdrawal has no effect on
                        the processing of personal data based on consent prior
                        to you withdrawal. For more information, please see our{" "}
                        <Link to="/s/privacy">privacy policy</Link>
                      </span>
                    }
                    id="marketing-emails"
                    checked={value}
                    onCheckedChange={onChange}
                    {...field}
                  />
                )}
              />
            </>
          ) : null}
        </div>
        <Button loading={loading} className="mt-8" type="submit">
          {emailVerificationRetryDue ? "Submit" : "Send Code"}
        </Button>
      </form>
    </div>
  );
};

export default VerifyEmail;
