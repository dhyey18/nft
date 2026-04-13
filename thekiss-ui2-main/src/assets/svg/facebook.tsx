import type { SVGProps } from "react";

interface Props extends SVGProps<SVGSVGElement> {}

const FacebookIcon: React.FC<Props> = (props) => {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" {...props}>
      <path
        fill="currentColor"
        d="M9.695 13.246H7.32c-.383 0-.504-.14-.504-.504V9.84c0-.383.145-.504.504-.504h2.375V7.223c0-.957.168-1.871.649-2.711.504-.864 1.222-1.442 2.136-1.778a5.351 5.351 0 0 1 1.848-.308h2.352c.336 0 .48.14.48.476v2.739c0 .336-.144.48-.48.48-.649 0-1.297 0-1.946.024-.644 0-.98.312-.98.984-.027.719 0 1.414 0 2.16h2.781c.387 0 .527.145.527.527v2.903c0 .386-.117.504-.527.504h-2.781v7.824c0 .41-.121.555-.555.555h-3c-.36 0-.504-.145-.504-.504v-7.852Zm0 0"
      />
    </svg>
  );
};

export default FacebookIcon;
