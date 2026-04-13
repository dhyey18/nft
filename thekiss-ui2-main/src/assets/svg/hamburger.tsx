import type { SVGProps } from "react";

interface Props extends SVGProps<SVGSVGElement> {}

const HamburgerIcon: React.FC<Props> = (props) => {
  return (
    <svg
      width="29"
      height="28"
      viewBox="0 0 29 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M4.30121 7.0001C4.30121 6.2269 4.92801 5.6001 5.70121 5.6001H22.5012C23.2744 5.6001 23.9012 6.2269 23.9012 7.0001C23.9012 7.7733 23.2744 8.4001 22.5012 8.4001H5.70121C4.92801 8.4001 4.30121 7.7733 4.30121 7.0001Z"
        fill="currentColor"
      />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M4.30121 14.0001C4.30121 13.2269 4.92801 12.6001 5.70121 12.6001H14.1012C14.8744 12.6001 15.5012 13.2269 15.5012 14.0001C15.5012 14.7733 14.8744 15.4001 14.1012 15.4001H5.70121C4.92801 15.4001 4.30121 14.7733 4.30121 14.0001Z"
        fill="currentColor"
      />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M4.30121 21.0001C4.30121 20.2269 4.92801 19.6001 5.70121 19.6001H22.5012C23.2744 19.6001 23.9012 20.2269 23.9012 21.0001C23.9012 21.7733 23.2744 22.4001 22.5012 22.4001H5.70121C4.92801 22.4001 4.30121 21.7733 4.30121 21.0001Z"
        fill="currentColor"
      />
    </svg>
  );
};

export default HamburgerIcon;
