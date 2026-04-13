import { emailPattern } from "@/utils/regex";
import { useForm } from "react-hook-form";
import { useUser } from "@/services/user";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { WalletError, WalletStatusCode } from "@/utils/w3a";
import GoogleColoredIcon from "@/assets/svg/google-colored";
// import EmailIcon from "@/assets/svg/email";
// import DiscordIcon from "@/assets/svg/discord";
// import FacebookCircleIcon from "@/assets/svg/facebook-circle";
import AppleIcon from "@/assets/svg/apple";
import { LoginParams } from "@/types/w3a";
import { cn } from "@/utils/cn";
import { useUI } from "@/services/managed-ui";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ConnectButton } from "@rainbow-me/rainbowkit";
// import Seperator from "@/components/ui/seperator";
import { TextField } from "@/components/ui/text-field";
import { Button } from "@/components/ui/button";

interface Props {
  fromPage?: boolean;
}

const LoginView: React.FC<Props> = ({ fromPage = false }) => {
  // const guid = Guids["wallet"];
  const {
    wallet: { login, loginExternal, loginState },
  } = useUser();
  const [loading, setLoading] = useState<LoginParams["type"] | "">("");
  const { closeModal, setModalView, openModal } = useUI();
  const params = useParams();
  const navigate = useNavigate();
  const { next = "/" } = params;
  const isConnected = loginState === "connected";

  useEffect(() => {
    if (isConnected) {
      if (fromPage) {
        navigate(next);
      } else closeModal();
    }
  }, [fromPage, isConnected, next, closeModal, navigate]);

  const {
    handleSubmit,
    register,
    getFieldState,
    formState: { errors },
  } = useForm<{ email: string }>();

  const onLogin = async (params: LoginParams) => {
    if (loading) return;
    setLoading(params.type);
    try {
      const res = await login({ type: "new", params });
      if (res) {
        setModalView("GREETING_VIEW", { cancelable: false });
        // const keys = await generateRecoveryCodes();
        // setModalView("VIEW_BACK_CODES", { cancelable: false }, keys);
        openModal();
      }
    } catch (e) {
      const err = e as WalletError;
      if (err.status === WalletStatusCode.NeedBackupShare) {
        setModalView("BACKUP_SHARE");
        openModal();
      } else if (
        err.status === WalletStatusCode.ThresholdNotMet ||
        err.status === WalletStatusCode.ResetForNoMetadata
      ) {
        console.log("reset needed.");
      } else {
        toast(
          err.message +
            ((err.e as Error)?.message ? "\n" + (err.e as Error).message : ""),
          {
            type: "error",
          }
        );
      }
      console.error({ err });
    } finally {
      setLoading("");
    }
  };
  const onSubmitPasswordless = ({ email }: { email: string }) => {
    if (!loading)
      toast("Please confirm the verifcation email sent to your inbox.", {
        type: "success",
      });
    onLogin({ type: "passwordless", email });
  };

  const emailState = getFieldState("email");

  return (
    <div
      className={cn(
        "w-full max-w-[700px] overflow-hidden pb-20",
        fromPage ? "mx-auto" : ""
      )}
    >
      <div className="-mx-4 flex flex-wrap overflow-hidden">
        <div className="mb-5 flex w-full justify-center overflow-hidden px-4">
          <div className="w-full max-w-md pl-1 pr-1 md:max-w-lg">
            <h2>Login</h2>
            <p className="mt-10 p-big">Login with your credentials</p>
            <form
              className="mt-5 w-full"
              onSubmit={handleSubmit(onSubmitPasswordless)}
            >
              <TextField
                label="Email"
                align="stretch"
                placeholder="Enter personal or work email address"
                desc={errors.email?.message}
                disabled={loading === "passwordless"}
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
                    message: "Please enter a valid email address.",
                  },
                })}
              />

              <p className="pb-2 pt-4">
                You find our Data Privacy Notice{" "}
                <Link to="/s/privacy" target="_blank">
                  here
                </Link>
                .
              </p>

              <div className="mt-4 flex w-full">
                <Button
                  loading={
                    loading === "passwordless"
                      ? "Waiting for verification"
                      : false
                  }
                  align={"stretch"}
                  type="submit"
                >
                  Login
                </Button>
              </div>
            </form>
            <div className="my-8 flex w-full justify-center">
              <span className="w-full text-center text-white caption">
                –––––––––– OR –––––––––––
              </span>
            </div>
            <div className="flex w-full flex-col gap-6">
              <Button
                variant={"accent"}
                align={"stretch"}
                loading={loading === "google"}
                onClick={() => {
                  onLogin({ type: "google" });
                }}
              >
                <GoogleColoredIcon />
              </Button>
              <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-1">
                {/* <Button
                  disabled
                  variant={"accent"}
                  align={"stretch"}
                  loading={loading === "facebook"}
                  onClick={() => {
                    onLogin({ type: "facebook" });
                  }}
                >
                  <FacebookCircleIcon />
                </Button> */}

                <Button
                  variant={"accent"}
                  align={"stretch"}
                  loading={loading === "apple"}
                  onClick={() => {
                    onLogin({ type: "apple" });
                  }}
                >
                  <AppleIcon className="text-txt" />
                </Button>
              </div>
            </div>
            <div className="my-6">
              <span className="text-grey-13 caption">
                We do not store any data related to your social logins.
              </span>
            </div>
            <div className="mt-6 flex w-full flex-col space-y-6">
              <h5 className="text-txt">External wallet</h5>
              <ConnectButton.Custom>
                {({ mounted }) => {
                  return (
                    <div
                      {...(!mounted && {
                        "aria-hidden": true,
                        style: {
                          opacity: 0,
                          pointerEvents: "none",
                          userSelect: "none",
                        },
                      })}
                      className="flex w-full"
                    >
                      <Button
                        onClick={() => {
                          loginExternal();
                          closeModal();
                        }}
                        variant={"outline"}
                        align={"stretch"}
                      >
                        Login with wallet
                      </Button>
                    </div>
                  );
                }}
              </ConnectButton.Custom>
            </div>
            <p
              className=" mt-8 cursor-pointer text-xl text-primary underline"
              onClick={() => {
                closeModal();
                setTimeout(() => {
                  setModalView("SIGN_UP_VIEW", {
                    size: "lg",
                    cancelable: true,
                  });
                  openModal();
                }, 200);
              }}
            >{`Don't have a account? Sign up`}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginView;
