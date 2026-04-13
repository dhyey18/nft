import useMediaQuery from "@mui/material/useMediaQuery";
import { useTheme } from "@mui/styles";

export const useIsMobile = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  return isMobile;
};
