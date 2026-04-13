import axios from "axios";
import {
  CMS_FAQ_PAGE_API,
  CMS_HOME_PAGE_API,
  CMS_PARTNERS_PAGE_API,
} from "@/utils/cms-constants";
import { CmsFaqData, CmsHomeData, CmsPartnersData } from "@/types/api";
// import useSWR from "swr";
import useSWRImmutable from "swr/immutable";
const fetcher = (url: string) => axios.get(url).then((res) => res.data);

function useCms() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { data: homeData } = useSWRImmutable<CmsHomeData, any>(
    CMS_HOME_PAGE_API,
    fetcher
  );
  const { data: partnersData } = useSWRImmutable<CmsPartnersData, never>(
    CMS_PARTNERS_PAGE_API,
    fetcher
  );

  const { data: faqData } = useSWRImmutable<CmsFaqData, never>(
    CMS_FAQ_PAGE_API,
    fetcher
  );

  return { homeData, partnersData, faqData };
}

export default useCms;
