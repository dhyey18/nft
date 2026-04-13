import { cn } from "@/utils/cn";
import { useUI } from "@/services/managed-ui";
import { Button } from "@/components/ui/button";

interface Props {
  fromPage?: boolean;
}

const AuthActionView: React.FC<Props> = () => {
  const { closeModal, setModalView, openModal } = useUI();

  return (
    <div
      className={cn(
        "-mt-8 h-screen w-full max-w-[682px] overflow-hidden  p-4 md:h-max md:p-14 "
      )}
    >
      <div className="flex w-full flex-col gap-6">
        <h2>Create account or login</h2>
        <p className="p-big">
          We may place these for analysis of our visitor data, to improve our
          website.
        </p>
        <div className="flex w-full flex-col gap-4">
          <Button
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
            variant={"outline"}
            align={"stretch"}
          >
            Sign up
          </Button>
          <Button
            onClick={() => {
              closeModal();
              setTimeout(() => {
                setModalView("LOGIN_VIEW", {
                  cancelable: true,
                });
                openModal();
              }, 200);
            }}
            variant={"outline"}
            align={"stretch"}
          >
            Login
          </Button>
        </div>
      </div>
    </div>
  );
};

export default AuthActionView;
