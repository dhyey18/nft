import HamburgerIcon from "@/assets/svg/hamburger";
import ProfileIcon from "@/assets/svg/profile";
import BuyButton from "@/components/modules/buy-button";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { HeaderMenuItems } from "@/constants/layout";
import { paths } from "@/routes/paths";
import { useUser } from "@/services/user";
import { Link } from "react-router-dom";

interface Props {}

const MobileMenu: React.FC<Props> = () => {
  const {
    wallet: { loginState, logout },
  } = useUser();

  return (
    <div className="relative lg:hidden">
      <Sheet>
        <SheetTrigger>
          <HamburgerIcon className="text-txt" />
        </SheetTrigger>
        <SheetContent className="space-y-8 overflow-y-auto">
          <SheetHeader>
            <SheetTitle>Menü</SheetTitle>
          </SheetHeader>
          <nav>
            <ul className="space-y-4">
              {HeaderMenuItems.map((m) => {
                return (
                  <li key={m.path}>
                    <SheetClose asChild>
                      <Link
                        target={m.external ? "_blank" : undefined}
                        rel={m.external ? "noreferrer noopener" : undefined}
                        to={m.path}
                        className="flex h-10 w-max flex-col space-y-2"
                      >
                        <span className=" text-xl font-bold text-white">
                          {m.title}
                        </span>

                        {location.pathname === m.path ? (
                          <div className="h-0 w-full border-t-2 border-primary" />
                        ) : null}
                      </Link>
                    </SheetClose>
                  </li>
                );
              })}
              {loginState === "connected" ? (
                <li>
                  <SheetClose asChild>
                    <Link
                      to={paths.main.myTokens}
                      className="flex h-10 flex-col space-y-2"
                    >
                      <div className="flex flex-1 items-center">
                        <ProfileIcon className="mr-2 flex-shrink-0 text-white" />
                        <span className=" text-xl font-bold text-white">
                          My Profile
                        </span>
                      </div>
                      {location.pathname === paths.main.myTokens ? (
                        <div className="h-0 border-t-2 border-primary" />
                      ) : null}
                    </Link>
                  </SheetClose>
                </li>
              ) : null}
            </ul>
          </nav>
          <SheetFooter>
            <SheetClose asChild>
              <BuyButton>Buy your NFT</BuyButton>
            </SheetClose>
            <SheetClose asChild>
              {loginState === "connected" ? (
                <Button
                  variant={"outline"}
                  onClick={() => {
                    logout();
                  }}
                >
                  Logout
                </Button>
              ) : (
                <Button
                  variant={"outline"}
                  loading={loginState !== "disconnected"}
                  asChild
                >
                  <Link to="/login">Login</Link>
                </Button>
              )}
            </SheetClose>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </div>
  );
};

export default MobileMenu;
