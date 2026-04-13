import PropTypes from "prop-types";
import { AppBarTop } from "./app-bar-top";
import { Footer2 } from "./Footer2";

export const MainLayout = ({
  children,
  onWhitelist,
  dontShowFunctionalButtons,
}) => (
  <>
    <AppBarTop
      onWhitelist={onWhitelist}
      dontShowFunctionalButtons={dontShowFunctionalButtons}
    />
    {children}
    <Footer2 />
  </>
);

MainLayout.propTypes = {
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
  ]).isRequired,
  dontShowFunctionalButtons: PropTypes.bool,
  onWhitelist: PropTypes.func,
};

MainLayout.defaultProps = {
  onWhitelist: null,
  dontShowFunctionalButtons: false,
};
