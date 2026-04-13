import { useQuery } from "react-query";

export const useBlogRss = (reactQueryConfig) => {
  const { data, isLoading } = useQuery(
    ["blog-posts"],
    () =>
      fetch(
        "https://api.rss2json.com/v1/api.json?rss_url=https://medium.com/feed/@thekissnft"
      ).then((res) => res.json()),
    {
      select: (res) => res?.items,
      ...reactQueryConfig,
    }
  );

  return {
    isLoading,
    posts: data,
  };
};
