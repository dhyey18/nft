import type { SVGProps } from "react";

interface Props extends SVGProps<SVGSVGElement> {}

const EthereumIcon: React.FC<Props> = (props) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="25"
      height="24"
      viewBox="0 0 25 24"
      fill="none"
      {...props}
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M19.8637 12.2245L12.4987 16.5773L5.13086 12.2245L12.4987 0L19.8637 12.2245Z"
        fill="currentColor"
      />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M19.8693 13.6205L12.4987 24L5.13086 13.6205L12.4987 17.9733L19.8693 13.6205Z"
        fill="currentColor"
      />
    </svg>
  );
};

export default EthereumIcon;
