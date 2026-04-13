import Logo from "@/assets/svg/logo";
import { Link, useLocation } from "react-router-dom";
import MobileMenu from "./mobile-menu";
import { HeaderMenuItems } from "@/constants/layout";
import { Button } from "@/components/ui/button";
import { useUI } from "@/services/managed-ui";
import { paths } from "@/routes/paths";
import ProfileIcon from "@/assets/svg/profile";
import { useUser } from "@/services/user";
import BuyButton from "@/components/modules/buy-button";

interface Props {}

const Header: React.FC<Props> = () => {
  const location = useLocation();
  const { openModal, setModalView } = useUI();
  const {
    wallet: { loginState, logout },
  } = useUser();

  return (
    <header
      className={
        " fixed top-0 z-layout h-header-md w-full border-b  border-background-1 bg-background md:h-header"
      }
    >
      <div className="container relative flex h-full items-center justify-between space-x-8 2xl:space-x-12">
        <Link to="/">
          <Logo className="h-[25px] w-[89.1px] text-white md:h-auto md:w-auto" />
        </Link>
        <nav className="hidden flex-1 lg:block">
          <ul className="flex items-center justify-between space-x-2">
            {HeaderMenuItems.map((m) => {
              return (
                <li key={m.path}>
                  <Link
                    target={m.external ? "_blank" : undefined}
                    rel={m.external ? "noreferrer noopener" : undefined}
                    to={m.path}
                    className="flex h-10 flex-col space-y-2"
                  >
                    <div className="flex flex-1  items-center px-2 transition-[opacity] duration-150  hover:opacity-80">
                      <span className="whitespace-nowrap font-roboto text-base font-medium text-white">
                        {m.title}
                      </span>
                    </div>
                    {location.pathname === m.path ? (
                      <div className="h-0 border-t-2 border-primary" />
                    ) : null}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="hidden items-center space-x-4 lg:flex">
          {loginState === "connected" ? (
            <div className="mr-4 hidden lg:flex">
              <Link
                to={paths.main.myTokens}
                className="flex h-10 flex-col space-y-2"
              >
                <div className="flex flex-1 items-center  px-2">
                  <ProfileIcon className="mr-2 flex-shrink-0 text-txt" />
                  <span className="whitespace-nowrap font-roboto text-base font-medium text-white">
                    My Profile
                  </span>
                </div>
                {location.pathname === paths.main.myTokens ? (
                  <div className="h-0 border-t-2 border-primary" />
                ) : null}
              </Link>
            </div>
          ) : null}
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
              className={
                location.pathname !== paths.main.login ? "visible" : "invisible"
              }
              loading={loginState !== "disconnected"}
              onClick={async () => {
                if (location.pathname !== paths.main.login) {
                  setModalView("LOGIN_VIEW", {
                    // size: "lg",
                    cancelable: true,
                  });
                  openModal();
                }
              }}
              px={"lg"}
            >
              Login
            </Button>
          )}
          <BuyButton>Buy your NFT</BuyButton>
        </div>
        <MobileMenu />
      </div>
    </header>
  );
};

export default Header;
