import type { SVGProps } from "react";

interface Props extends SVGProps<SVGSVGElement> {}

const MinusIcon: React.FC<Props> = (props) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="30"
      height="30"
      viewBox="0 0 30 30"
      fill="none"
      {...props}
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M7.5 15C7.5 14.1716 8.17157 13.5 9 13.5L21 13.5C21.8284 13.5 22.5 14.1716 22.5 15C22.5 15.8284 21.8284 16.5 21 16.5L9 16.5C8.17157 16.5 7.5 15.8284 7.5 15Z"
        fill="currentColor"
      />
    </svg>
  );
};

export default MinusIcon;
