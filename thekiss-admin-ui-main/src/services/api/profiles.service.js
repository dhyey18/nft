import { useQuery } from 'react-query';
import { useHttp } from './http.service';
import { filterToQuery } from '../filter-to-query';

export const createExportProfilesUrl = ({filters, pagination, sorting}) => {
  const token = window.sessionStorage.getItem('SKEPTIC_TOKEN');
  const queries = filters ? filterToQuery(filters) : '';
  const paginationQuery =pagination ? `page_number=${pagination?.page}&page_limit=${pagination?.pageSize}` : '';
  const sortQuery = sorting?.length > 0 ? `&sort_field=${sorting[0].field}&sort_type=${sorting[0].sort}` : '';
  return `/profiles?skeptic_token=${token}&${queries}&${paginationQuery}&${sortQuery}`;
};

export const useGetProfiles = ({filters, pagination, sorting, ...reactQueryOptions}) => {
  const http = useHttp();
  const url = createExportProfilesUrl({filters, pagination, sorting});
  const { data, isLoading } = useQuery(
    url,
    () => http.get(url),
    {
      ...reactQueryOptions,
      select: (data) => data.results,
    }
  );

  return {
    profiles: {
      results: data?.results?.map((row) => ({
          ...row,
          full_name: `${row.first_name ?? ''} ${row.middle_name ?? ''} ${row.last_name ?? ''}`,
        })),
      total_rows: data?.total_rows,
    },
    isLoading,
  };
};
