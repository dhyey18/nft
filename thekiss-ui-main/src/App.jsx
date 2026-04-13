import { QueryClient, QueryClientProvider } from "react-query";
import { SnackbarProvider } from "notistack";
import { ThemeProvider } from "@mui/material";
import { ReactQueryDevtools } from "react-query/devtools";
import { SkepticProvider } from "@arteq-tech/skeptic-connect";
import { AppRouter } from "./routes";
import { theme } from "./theme";

const queryClient = new QueryClient();
export const App = () => (
  <ThemeProvider theme={theme}>
    <SnackbarProvider>
      <QueryClientProvider client={queryClient}>
        <SkepticProvider>
          <AppRouter />
          {process.env.NODE_ENV === "development" && (
            <ReactQueryDevtools initialIsOpen={false} />
          )}
        </SkepticProvider>
      </QueryClientProvider>
    </SnackbarProvider>
  </ThemeProvider>
);
