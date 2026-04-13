import type { SVGProps } from "react";

interface Props extends SVGProps<SVGSVGElement> {}

const FacebookCircleIcon: React.FC<Props> = (props) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="25"
      height="24"
      viewBox="0 0 25 24"
      fill="none"
      className="text-[#3B5998]"
      {...props}
    >
      <path
        d="M12.25 0C5.62294 0 0.25 5.40537 0.25 12.0724C0.25 18.0972 4.63764 23.0909 10.3754 24V15.5629H7.32711V12.0724H10.3754V9.41262C10.3754 6.38455 12.1672 4.71476 14.9071 4.71476C16.22 4.71476 17.5953 4.9502 17.5953 4.9502V7.91911H16.0784C14.5902 7.91911 14.1246 8.85119 14.1246 9.80622V12.07H17.4501L16.9185 15.5605H14.1246V23.9976C19.8624 23.0933 24.25 18.0984 24.25 12.0724C24.25 5.40537 18.8771 0 12.25 0Z"
        fill="currentColor"
      />
    </svg>
  );
};

export default FacebookCircleIcon;
