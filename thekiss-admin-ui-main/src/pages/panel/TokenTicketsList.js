import { useCallback, useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Box, Card, Tabs, Tab, Button, Divider, Container, SvgIcon } from '@mui/material';

import GetAppIcon from '@mui/icons-material/GetApp';
import {
  GridToolbarColumnsButton,
  GridToolbarContainer,
  GridToolbarDensitySelector,
  GridToolbarFilterButton,
  useGridApiRef,
  DataGridPro,
} from '@mui/x-data-grid-pro';
import { createGetTicketsUrl, useGetTickets } from '../../services/api/tickets.service';
import { PATH_DASHBOARD } from '../../routes/paths';
import useSettings from '../../hooks/useSettings';
import Page from '../../components/Page';
// import Scrollbar from '../../components/Scrollbar';
import HeaderBreadcrumbs from '../../components/HeaderBreadcrumbs';
// import InvoiceAnalytic from '../../sections/@dashboard/invoice/InvoiceAnalytic';
import { predefinedFilters, initialState, ticketsTableMetadata } from '../../constants/tickets';

const dateToTs = (dateStr) => Math.floor(new Date(dateStr).getTime() / 1000)

export default function TicketsList() {
  const navigate = useNavigate();
  const { themeStretch } = useSettings();
  const params = new URLSearchParams(useLocation().search);

  const [predefinedFilter, setPredefinedFilter] = useState(predefinedFilters[0].title);
  const [page, setPage] = useState(params.get('p') ? parseInt(params.get('p'), 10) - 1 : 0);
  const [pageSize, setPageSize] = useState(params.get('ps') ? parseInt(params.get('ps'), 10) : 50);

  const [filters, setFilters] = useState([]);
  const [sorting, setSorting] = useState([]);

  useEffect(() => {
    navigate(`${window.location.pathname}?p=${page + 1}&ps=${pageSize}`);
  }, [page, pageSize, navigate]);

  const pagination = useMemo(
    () => ({
      page,
      pageSize,
    }),
    [page, pageSize]
  );

  const handleFilterChange = (newFilters) => {
    console.log({newFilters})
    setFilters({
      items: newFilters.items.map((f) => ({
        ...f,
        value: ({
          'valid_from_ts': dateToTs(f.value),
          'expire_ts': dateToTs(f.value)
        })[f.columnField] ?? f.value
      }))
    });
  };

  const handleSortModelChange = useCallback((sortModel) => {
    setSorting(sortModel);
  }, []);

  // const { payments, isLoading } = useGetPayments({
  //   filters: filters.items,
  //   pagination,
  //   sorting,
  //   onSuccess: () => pageSize,
  // });
  const { tickets, isLoading } = useGetTickets({filters: filters.items, pagination, sorting, onSuccess: () => pageSize});
  const apiRef = useGridApiRef();
  const exportPaymentsLink = `${window.servicesURL}/admin${createGetTicketsUrl({
    filters: filters.items,
    sorting,
  })}&export=csv`;

  function CustomToolbar() {
    return (
      <GridToolbarContainer>
        <GridToolbarColumnsButton />
        <GridToolbarFilterButton />
        <GridToolbarDensitySelector />
        <Button
          size="small"
          variant="text"
          sx={{ color: (theme) => theme.palette.primary.main, textDecoration: 'inherit' }}
          component="a"
          href={exportPaymentsLink}
        >
          <SvgIcon component={GetAppIcon} sx={{ verticalAlign: 'middle' }} size="small" />
          Export
        </Button>
      </GridToolbarContainer>
    );
  }
  return (
    <Page title="Complimentary Tickets">
      <Container maxWidth={themeStretch ? false : 'lg'}>
        <HeaderBreadcrumbs
          heading="Tickets"
          links={[
            { name: 'Dashboard', href: PATH_DASHBOARD.root },
            { name: 'Tokens', href: PATH_DASHBOARD.tokens.list },
            { name: 'Tickets' },
          ]}
        />

        <Card>
          <Tabs
            allowScrollButtonsMobile
            variant="scrollable"
            scrollButtons="auto"
            value={predefinedFilter}
            onChange={setPredefinedFilter}
            sx={{ px: 1, bgcolor: 'background.neutral' }}
          >
            {predefinedFilters.map((pf) => (
              <Tab
                disableRipple
                key={pf.title}
                label={pf.title}
                value={pf.title}
                onClick={() => {
                  setPredefinedFilter(pf.title)
                  apiRef.current.setFilterModel({
                    items: pf.criteria.map((c) => ({
                      value: c.value,
                      columnField: c.column,
                      operatorValue: c.operator,
                    })),
                  });
                }}
              />
            ))}
          </Tabs>
          <Divider />
          <Box sx={{ height: '70vh', width: '100%' }}>
            <DataGridPro
              pagination
              initialState={initialState}
              page={page}
              apiRef={apiRef}
              density="compact"
              filterMode="server"
              loading={isLoading}
              pageSize={pageSize}
              sortingMode="server"
              paginationMode="server"
              onPageChange={(newPage) => {
                if (!isLoading) {
                  setPage(newPage);
                }
              }}
              disableSelectionOnClick
              onPageSizeChange={setPageSize}
              rows={tickets?.results ?? []}
              rowCount={tickets?.total_rows}
              columns={ticketsTableMetadata}
              components={{ Toolbar: CustomToolbar }}
              onFilterModelChange={handleFilterChange}
              onSortModelChange={handleSortModelChange}
              rowsPerPageOptions={[25, 50, 100, 200, 1000]}
              getRowId={(row) => row.insert_ts + row.code}
            />
          </Box>
        </Card>
      </Container>
    </Page>
  );
}
