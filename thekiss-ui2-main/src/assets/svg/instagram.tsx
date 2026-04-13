import type { SVGProps } from "react";

interface Props extends SVGProps<SVGSVGElement> {}

const InstagramIcon: React.FC<Props> = (props) => {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" {...props}>
      <path
        fill="currentColor"
        d="M17.504 0H6.496A6.503 6.503 0 0 0 0 6.496v11.008A6.503 6.503 0 0 0 6.496 24h11.008A6.503 6.503 0 0 0 24 17.504V6.496A6.503 6.503 0 0 0 17.504 0ZM12 18.563A6.572 6.572 0 0 1 5.437 12 6.572 6.572 0 0 1 12 5.437 6.572 6.572 0 0 1 18.563 12 6.572 6.572 0 0 1 12 18.563Zm6.719-11.579a1.94 1.94 0 0 1 0-3.879c1.07 0 1.941.872 1.941 1.942a1.94 1.94 0 0 1-1.941 1.937Zm0 0"
      />
      <path
        fill="currentColor"
        d="M12 6.844A5.161 5.161 0 0 0 6.844 12 5.161 5.161 0 0 0 12 17.156 5.161 5.161 0 0 0 17.156 12 5.161 5.161 0 0 0 12 6.844ZM18.719 4.516a.532.532 0 1 0 0 1.063.532.532 0 0 0 0-1.063Zm0 0"
      />
    </svg>
  );
};

export default InstagramIcon;
