import { useQuery, useMutation } from 'react-query';
import { useHttp } from './http.service';
import { filterToQuery } from '../filter-to-query';

export const createExportTokensUrl = ({filters, pagination, sorting, sendSkepticToken}) => {
  const token = window.sessionStorage.getItem('SKEPTIC_TOKEN');
  const queries = filters ? filterToQuery(filters) : '';
  const paginationQuery = pagination ? `page_number=${pagination?.page}&page_limit=${pagination?.pageSize}` : '';
  const sortQuery = sorting?.length > 0 ? `&sort_field=${sorting[0].field}&sort_type=${sorting[0].sort}` : '';
  return `/tokens?${sendSkepticToken ? `skeptic_token=${token}&` : ''}${queries}&${paginationQuery}&${sortQuery}`;
};

export const useGetTokens = ({filters, pagination, sorting, ...reactQueryOptions}) => {
  const http = useHttp();
  const url = createExportTokensUrl({filters, pagination, sorting});
  const { data, isLoading } = useQuery(
    url,
    () => http.get(url),
    {
      ...reactQueryOptions,
      select: (data) => data.results,
    }
  );
  return {
    tokens: {
      results: data?.results?.map((token) => {
        const md = JSON.parse(token.metadata);
        return {
          ...token,
          ordinal: md.id,
          x: md.arteq?.thekiss?.token.attributes.fraction.x,
          y: md.arteq?.thekiss?.token.attributes.fraction.y,
          tile: md.arteq?.thekiss?.token.data.tile[0].url,
          nft: md.arteq?.thekiss?.token.data.nft[0].url,
        };
      }),
      total_rows: data?.total_rows,
    },
    isLoading,
  };
};

export const useMutateSyncToken = () => {
  const http = useHttp();
  const { mutate, isLoading, mutateAsync, isError } = useMutation(
    (tokenId) => http.post(`/tokens/sync/${tokenId}`)
  );

  return {
    mutateSyncToken: mutate,
    mutateSyncTokenAsync: mutateAsync,
    isLoading,
    isError
  };
};
