import { dedicationApi } from "@/services/api/dedication";
import { useRequestImmutable } from "@/services/api/use-request";
import {
  DedicationDetailRequest,
  DedicationDetailResponse,
  DedicationSettingsRequest,
} from "@/types/api";
import { withRecaptcha } from "@/utils/recaptcha";
import { useEffect, useState } from "react";

function useDedication() {
  const [tokenId, setTokenId] = useState(0);
  const [details, setDetails] = useState<DedicationDetailResponse | undefined>(
    undefined
  );
  const { data: settings } = useRequestImmutable(dedicationApi.getSettings());
  // const { data: details } = useRequestImmutable(
  //   dedicationApi.getDetails(tokenID),
  //   { shouldRetryOnError: false }
  // );

  useEffect(() => {
    if (tokenId) {
      dedicationApi
        .getDetails(tokenId)
        .fetch()
        .then((res) => {
          setDetails(res.results);
        });
    }
  }, [tokenId]);

  const setDedicationSettings = async (data: DedicationSettingsRequest) => {
    await dedicationApi
      .setSettings(data)
      .fetch()
      .then((res) => {
        console.log(res);
      })
      .catch((err) => console.log(err));
  };

  const setDedication = async (data: DedicationDetailRequest) => {
    await withRecaptcha("setDedicationAction", (rcToken) =>
      dedicationApi.setDetails(tokenId, { ...data, rc_token: rcToken }).fetch()
    )();
  };

  return {
    myTokenSettings: settings?.results?.profileInfo,
    tokenDetails: details,
    setDedication,
    setDedicationSettings,
    setTokenId,
    tokenId,
  };
}

export default useDedication;
