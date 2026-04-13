import { useQuery } from 'react-query';
import { useHttp } from './http.service';
import { filterToQuery } from '../filter-to-query';

export const createGetTicketsUrl = ({filters, pagination, sorting}) => {
  const token = window.sessionStorage.getItem('SKEPTIC_TOKEN');
  const queries = filters ? filterToQuery(filters) : '';
  const paginationQuery = pagination ? `page_number=${pagination.page}&page_limit=${pagination.pageSize}` : '';
  const sortQuery = sorting?.length > 0 ? `&sort_field=${sorting[0].field}&sort_type=${sorting[0].sort}` : '';
  return `/tickets?skeptic_token=${token}&${queries}&${paginationQuery}&${sortQuery}`;
};

const FIVE_MINUTES = 5 * 60 * 1000;

export const useGetTickets = ({filters, pagination, sorting, ...reactQueryOptions}) => {
  const http = useHttp();
  const url = createGetTicketsUrl({filters, pagination, sorting});
  const { data, isLoading } = useQuery(
    url,
    () => http.get(url),
    {
      ...reactQueryOptions,
      staleTime: FIVE_MINUTES,
      select: (data) => data.results,
    }
  );

  return {
    tickets: data,
    isLoading,
  };
};
