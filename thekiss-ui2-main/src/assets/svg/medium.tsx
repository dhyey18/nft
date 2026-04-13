import type { SVGProps } from "react";

interface Props extends SVGProps<SVGSVGElement> {}

const MediumIcon: React.FC<Props> = (props) => {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" {...props}>
      <path
        fill="currentColor"
        d="M6.77 5.156c3.738 0 6.77 3.051 6.77 6.817 0 3.761-3.032 6.812-6.77 6.812-3.739 0-6.77-3.05-6.77-6.812 0-3.766 3.031-6.817 6.77-6.817Zm10.808.399c1.871 0 3.383 2.875 3.383 6.418s-1.512 6.414-3.383 6.414c-1.867 0-3.383-2.871-3.383-6.414 0-3.543 1.516-6.418 3.383-6.418Zm5.23.668c.66 0 1.192 2.574 1.192 5.75 0 3.172-.531 5.746-1.191 5.746-.657 0-1.188-2.574-1.188-5.746 0-3.176.531-5.75 1.188-5.75Zm0 0"
      />
    </svg>
  );
};

export default MediumIcon;
