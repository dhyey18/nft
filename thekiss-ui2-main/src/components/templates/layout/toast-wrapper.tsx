import {
  type CloseButtonProps,
  type IconProps,
  ToastContainer,
} from "react-toastify";
import { cn } from "@/utils/cn";
import { CheckedIcon } from "@/assets/svg/checked";
import HandIcon from "@/assets/svg/hand";

import "@/styles/toast.css";

const CloseButton = ({ closeToast }: CloseButtonProps) => (
  <button
    className="ml-4 flex h-12 w-12 flex-shrink-0 items-center justify-center text-inherit"
    onClick={closeToast}
  >
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      className="text-inherit"
    >
      <path
        d="M13.3139 11.9001L16.8489 8.36406C16.9445 8.27182 17.0206 8.16147 17.073 8.03947C17.1255 7.91746 17.153 7.78624 17.1542 7.65346C17.1553 7.52069 17.13 7.38901 17.0798 7.26611C17.0295 7.14321 16.9552 7.03156 16.8613 6.93767C16.7674 6.84378 16.6558 6.76952 16.5329 6.71924C16.41 6.66896 16.2783 6.64366 16.1455 6.64481C16.0128 6.64597 15.8815 6.67355 15.7595 6.72596C15.6375 6.77837 15.5272 6.85455 15.4349 6.95006L11.8989 10.4851L8.36394 6.95006C8.27169 6.85455 8.16135 6.77837 8.03935 6.72596C7.91734 6.67355 7.78612 6.64597 7.65334 6.64481C7.52056 6.64366 7.38888 6.66896 7.26599 6.71924C7.14309 6.76952 7.03144 6.84378 6.93755 6.93767C6.84365 7.03156 6.7694 7.14321 6.71912 7.26611C6.66884 7.38901 6.64354 7.52069 6.64469 7.65346C6.64584 7.78624 6.67343 7.91746 6.72584 8.03947C6.77825 8.16147 6.85443 8.27182 6.94994 8.36406L10.4849 11.8991L6.94994 15.4351C6.85443 15.5273 6.77825 15.6377 6.72584 15.7597C6.67343 15.8817 6.64584 16.0129 6.64469 16.1457C6.64354 16.2784 6.66884 16.4101 6.71912 16.533C6.7694 16.6559 6.84365 16.7676 6.93755 16.8615C7.03144 16.9554 7.14309 17.0296 7.26599 17.0799C7.38888 17.1302 7.52056 17.1555 7.65334 17.1543C7.78612 17.1532 7.91734 17.1256 8.03935 17.0732C8.16135 17.0208 8.27169 16.9446 8.36394 16.8491L11.8989 13.3141L15.4349 16.8491C15.5272 16.9446 15.6375 17.0208 15.7595 17.0732C15.8815 17.1256 16.0128 17.1532 16.1455 17.1543C16.2783 17.1555 16.41 17.1302 16.5329 17.0799C16.6558 17.0296 16.7674 16.9554 16.8613 16.8615C16.9552 16.7676 17.0295 16.6559 17.0798 16.533C17.13 16.4101 17.1553 16.2784 17.1542 16.1457C17.153 16.0129 17.1255 15.8817 17.073 15.7597C17.0206 15.6377 16.9445 15.5273 16.8489 15.4351L13.3139 11.8991V11.9001Z"
        fill="currentColor"
      />
    </svg>
  </button>
);

const Icons = ({ type }: IconProps) => {
  if (type !== "success" && type !== "error") return null;
  return (
    <div className="mr-4 flex h-12 w-10 flex-shrink-0 justify-between">
      <div
        className={cn(
          "h-full w-[3px]",
          type === "success"
            ? "bg-accent"
            : type === "error"
              ? "bg-[#AF1A1A]"
              : ""
        )}
      />
      <div
        className={cn(
          "flex h-full w-6 items-center",
          type === "success"
            ? "text-accent"
            : type === "error"
              ? "text-white"
              : ""
        )}
      >
        {type === "success" ? (
          <CheckedIcon className="text-inherit" />
        ) : (
          <HandIcon className="text-inherit" />
        )}
      </div>
    </div>
  );
};

interface Props {}

const ToastWrapper: React.FC<Props> = () => {
  return (
    <ToastContainer
      limit={5}
      theme="colored"
      position="top-right"
      draggable={false}
      icon={Icons}
      closeButton={CloseButton}
    />
  );
};

export default ToastWrapper;
