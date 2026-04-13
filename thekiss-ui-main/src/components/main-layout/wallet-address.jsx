import PropTypes from "prop-types";

export const WalletAddress = ({ children, maxLength }) => {
  if (!children) {
    return null;
  }
  const first = children.slice(0, Math.floor(maxLength / 2));
  const last = children.slice(-Math.floor(maxLength / 2));

  return `${first}...${last}`;
};

WalletAddress.propTypes = {
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
  ]),
  maxLength: PropTypes.number,
};

WalletAddress.defaultProps = {
  children: "",
  maxLength: 10,
};
