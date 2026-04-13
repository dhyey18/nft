import axios from "axios";
import { CMS_SHOP_PAGE_API } from "@/utils/cms-constants";
import useSWRImmutable from "swr/immutable";
import { CmsShopData } from "@/types/api";
const fetcher = (url: string) => axios.get(url).then((res) => res.data);

function useShopCms() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { data } = useSWRImmutable<CmsShopData, never>(
    CMS_SHOP_PAGE_API,
    fetcher
  );

  return { data };
}

export default useShopCms;
