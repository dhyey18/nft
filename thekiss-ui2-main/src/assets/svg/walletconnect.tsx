import type { SVGProps } from "react";

interface Props extends SVGProps<SVGSVGElement> {}

const WalletConnectIcon: React.FC<Props> = (props) => {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" {...props}>
      <path
        stroke="none"
        fillRule="nonzero"
        fillOpacity={1}
        fill="#3a99fb"
        d="M5.344 7.871c3.617-3.543 9.48-3.543 13.101 0l.438.426c.18.18.18.465 0 .64l-1.488 1.461a.233.233 0 0 1-.329 0l-.601-.582c-2.52-2.472-6.617-2.472-9.137 0l-.644.625a.229.229 0 0 1-.325 0l-1.496-1.46a.448.448 0 0 1 0-.641Zm16.183 3.016 1.325 1.297c.18.175.18.46 0 .64l-5.977 5.856a.474.474 0 0 1-.656 0l-4.246-4.157a.12.12 0 0 0-.164 0L7.57 18.68a.474.474 0 0 1-.656 0l-5.98-5.852a.441.441 0 0 1 0-.64l1.324-1.297a.474.474 0 0 1 .656 0l4.242 4.156a.12.12 0 0 0 .164 0l4.242-4.156a.474.474 0 0 1 .657 0l4.242 4.156a.12.12 0 0 0 .164 0l4.246-4.156a.463.463 0 0 1 .656-.004Zm0 0"
      />
    </svg>
  );
};

export default WalletConnectIcon;
