import { Grid } from "@mui/material";
import {
  useParams,
  // useNavigate
} from "react-router-dom";
import { useState } from "react";
import { MainLayout } from "../../components/main-layout";
// import GustavKlimatGold from "../../assets/images/gustav-klimat-gold.svg";
import {
  TokenInfo,
  // SuccessAndShare,
  Dedications,
  DedicationForm,
} from "./forms";
import { TOKEN_FORM } from "./constants";
import { useTokenInfo } from "../../services/api/token.service";

export const TokensPage = () => {
  const { ord } = useParams();
  const { tokenInfo } = useTokenInfo(ord);
  const [currentForm, setCurrentForm] = useState(TOKEN_FORM.DETAILS);

  return (
    <MainLayout>
      <Grid
        container
        justifyContent="center"
        sx={{ maxWidth: 1600, margin: "0 auto", pt: 5 }}
      >
        {/* <Grid item sm="auto">
          <img src={GustavKlimatGold} alt="Gustav Klimat" />
        </Grid> */}
        <Grid item xs={12} pl={4} sm="auto">
          {tokenInfo?.tokenURIData?.image && (
            <img
              width="585"
              src={tokenInfo?.tokenURIData?.image}
              alt="The Kiss"
            />
          )}
        </Grid>
        <Grid
          item
          xs={12}
          lg
          md={12}
          sx={{ mt: { md: 5, sm: 5, xs: 5, lg: 0, xl: 0 } }}
        >
          {
            {
              [TOKEN_FORM.DETAILS]: (
                <TokenInfo ord={ord} goToForm={setCurrentForm} />
              ),
              // [TOKEN_FORM.SUCCESS]: (
              //   <SuccessAndShare tokenID={ord} goToForm={setCurrentForm} />
              // ),
              [TOKEN_FORM.DEDICATIONS]: (
                <Dedications tokenID={ord} goToForm={setCurrentForm} />
              ),
              [TOKEN_FORM.DEDICATE]: (
                <DedicationForm tokenID={ord} goToForm={setCurrentForm} />
              ),
            }[currentForm]
          }
        </Grid>
      </Grid>
    </MainLayout>
  );
};
