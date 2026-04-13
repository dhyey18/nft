import { useLayoutEffect } from "react";
import { useLocation } from "react-router-dom";

export const ScrollTop = () => {
  const location = useLocation();
  useLayoutEffect(() => {
    // document?.documentElement?.scrollTo(0, 0);
    if ("scrollTop" in window) {
      window?.scrollTop(0, 0);
    }
  }, [location.pathname]);

  return null;
};
