import { type ReactNode } from "react";
import { Link } from "react-router-dom";

interface Props {
  to: string;
  children?: ReactNode;
}

const InternalLink: React.FC<Props> = ({ to, children }) => {
  return <Link to={to}>{children}</Link>;
};

export default InternalLink;
