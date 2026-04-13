import { emailPattern } from "@/utils/regex";
import { useForm } from "react-hook-form";
import { useUser } from "@/services/user";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { WalletError, WalletStatusCode } from "@/utils/w3a";
import GoogleColoredIcon from "@/assets/svg/google-colored";
import EmailIcon from "@/assets/svg/email";
// import DiscordIcon from "@/assets/svg/discord";
import FacebookCircleIcon from "@/assets/svg/facebook-circle";
import AppleIcon from "@/assets/svg/apple";
import { LoginParams } from "@/types/w3a";
import { cn } from "@/utils/cn";
import { useUI } from "@/services/managed-ui";
import { useNavigate, useParams } from "react-router-dom";
import { ConnectButton } from "@rainbow-me/rainbowkit";
import Seperator from "@/components/ui/seperator";
import { TextField } from "@/components/ui/text-field";
import { Button } from "@/components/ui/button";

const Guids = {
  wallet: {
    endDesc:
      "Welcome to your profile! Now you can store and view your NFTs hassle-free. If you need assistance, our support team is just a message away. Enjoy exploring the NFT world!",
    items: [
      {
        id: 1,
        title: "Your Profile is Your Wallet",
        desc: `Don't worry; we're simplifying things. Your profile doubles as a secure wallet for your NFTs.`,
      },
      {
        id: 2,
        title: "Effortless Email-Linked Wallet",
        desc: "Create your wallet using your email. It's a quick and easy process – we'll walk you through it!",
      },
      {
        id: 3,
        title: "Link Existing Wallet",
        desc: `Already have a wallet? No problem. Easily link it to your new profile by selecting "Login with wallet” under “Already have an account”.`,
      },
      {
        id: 4,
        title: "Verify Your Email",
        desc: "Enter your email and verify it to ensure you're in control.",
      },
    ],
  },
};

interface Props {
  fromPage?: boolean;
}

const LoginView: React.FC<Props> = ({ fromPage = false }) => {
  const guid = Guids["wallet"];
  const {
    wallet: { login, generateRecoveryCodes, loginExternal, loginState },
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
        const keys = await generateRecoveryCodes();
        setModalView("VIEW_BACK_CODES", { cancelable: false }, keys);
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
        "w-full max-w-[1045px] overflow-hidden  pb-20",
        fromPage ? "mx-auto" : ""
      )}
    >
      <div className="-mx-4 flex flex-wrap overflow-hidden">
        <div className="mb-5 flex w-full justify-center overflow-hidden px-4 md:w-1/2 md:justify-start">
          <div className="w-full max-w-md pl-1 pr-1 md:max-w-lg md:pl-10 md:pr-0">
            <h2>Login</h2>
            <p className="mt-10 p-big">Your blockchain wallet with one click</p>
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
            <div className="grid w-full grid-cols-1 gap-6 pt-2 md:grid-cols-2">
              <Button
                variant={"accent"}
                align={"stretch"}
                // className="md:col-span-2"
                loading={loading === "google"}
                onClick={() => {
                  onLogin({ type: "google" });
                }}
              >
                <GoogleColoredIcon />
              </Button>

              <Button
                variant={"accent"}
                align={"stretch"}
                loading={loading === "password"}
                // className="md:col-span-2"
                onClick={() => {
                  onLogin({ type: "password" });
                }}
              >
                <EmailIcon className="h-5 w-5 text-txt" />
              </Button>

              {/* <Button
                variant={"accent"}
                align={"stretch"}
                loading={loading === "discord"}
                onClick={() => {
                  onLogin({ type: "discord" });
                }}
              >
                <DiscordIcon />
              </Button> */}

              <Button
                disabled
                variant={"accent"}
                align={"stretch"}
                loading={loading === "facebook"}
                onClick={() => {
                  onLogin({ type: "facebook" });
                }}
              >
                <FacebookCircleIcon />
              </Button>

              <Button
                disabled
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
              {/* <ConnectButton /> */}
              {/* <Button
                variant={"outline"}
                align={"stretch"}
                className="text-txt hover:text-background"
              >
                Login with wallet
              </Button> */}
            </div>
          </div>
        </div>
        <div className=" flex w-full flex-col items-center overflow-hidden px-4  md:w-1/2 md:items-end">
          <div className="w-full">
            <Seperator />
          </div>
          <div className="mt-16 w-full max-w-md space-y-12 md:mt-0">
            <h2>Easy 5-Step Guide to Create Your Wallet:</h2>
            <div className="space-y-6">
              {guid.items.map((m) => (
                <div className="space-y-4" key={m.id}>
                  <h5>{m.title}</h5>
                  <p className="p-big">{m.desc}</p>
                </div>
              ))}
            </div>
            {guid.endDesc ? (
              <div className="pt-4">
                <p className="p-big">{guid.endDesc}</p>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginView;
