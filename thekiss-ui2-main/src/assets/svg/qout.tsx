import type { SVGProps } from "react";

interface Props extends SVGProps<SVGSVGElement> {}

const QoutIcon: React.FC<Props> = (props) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="38.656"
      height="31.687"
      viewBox="0 0 38.656 31.687"
      {...props}
    >
      <path
        d="M11.875.275C5.124,6.21.605,13.288.605,22.217c0,6.86,4.138,9.746,8.766,9.746,5.063,0,8.875-3.376,8.875-8.167A7.936,7.936,0,0,0,9.97,15.847v-.436c0-2.069,1.906-5.39,7.187-10.4Zm21.07,0C26.14,6.21,21.621,13.288,21.621,22.217c0,6.86,4.192,9.746,8.766,9.746,5.063,0,8.875-3.376,8.875-8.167a7.9,7.9,0,0,0-8.276-7.949v-.381c0-2.123,1.906-5.445,7.241-10.4Z"
        transform="translate(39.261 31.962) rotate(180)"
        fill="currentColor"
      />
    </svg>
  );
};

export default QoutIcon;
