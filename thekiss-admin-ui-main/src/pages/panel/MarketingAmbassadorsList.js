/* eslint-disable camelcase */
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
// import { useTheme } from '@mui/material/styles';
import { Box, Card, Tabs, Tab, Divider, Container } from '@mui/material';
import {
  GridToolbarColumnsButton,
  GridToolbarContainer,
  GridToolbarDensitySelector,
  GridToolbarFilterButton,
  useGridApiRef,
  DataGridPro,
} from '@mui/x-data-grid-pro';
import { useGetPayments } from '../../services/api/payments.service';
import { PATH_DASHBOARD } from '../../routes/paths';
import useSettings from '../../hooks/useSettings';
import Page from '../../components/Page';
// import Scrollbar from '../../components/Scrollbar';
import HeaderBreadcrumbs from '../../components/HeaderBreadcrumbs';
// import InvoiceAnalytic from '../../sections/@dashboard/invoice/InvoiceAnalytic';
import { predefinedFilters, initialState, paymentsTableMetadata } from '../../constants/ambassadors';
// import { useGetAmbassadorStats } from '../../services/api/ambassador.service';

export default function MarketingAmbassadorsList() {
  // const theme = useTheme();
  const navigate = useNavigate();
  const { themeStretch } = useSettings();
  const params = new URLSearchParams(useLocation().search);

  const [predefinedFilter, setPredefinedFilter] = useState(predefinedFilters[0]);
  const [page, setPage] = useState(params.get('p') ? parseInt(params.get('p'), 10) - 1 : 0);
  const [pageSize, setPageSize] = useState(params.get('ps') ? parseInt(params.get('ps'), 10) : 50);

  const [filters, setFilters] = useState({ items: initialState.filter?.filterModel?.items ?? [] });
  const [sorting, setSorting] = useState([]);
  // const { ambassadorStats, ambassadorStatsIsLoading } = useGetAmbassadorStats({
  //   refCode: filters.items.filter((item) => item.columnField === 'referral_code')?.[0]?.value,
  // });
  // const { dashboardStats } = useDashboardStats();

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
    setFilters({
      items: newFilters.items.map((f) =>
        f.columnField === 'payment_ts' ? { ...f, value: Number(new Date(f.value)) / 1000 } : f
      ),
    });
  };

  const handleSortModelChange = useCallback((sortModel) => {
    setSorting(sortModel);
  }, []);

  const { payments, isLoading } = useGetPayments({
    filters: filters.items,
    pagination,
    sorting,
    onSuccess: () => pageSize,
  });
  const apiRef = useGridApiRef();
  // const exportPaymentsLink = `${window.servicesURL}/admin${createGetPaymentsUrl({
  //   filters: filters.items,
  //   sorting,
  // })}&export=csv`;

  function CustomToolbar() {
    return (
      <GridToolbarContainer>
        <GridToolbarColumnsButton />
        <GridToolbarFilterButton />
        <GridToolbarDensitySelector />
        {/* <Button
          size="small"
          variant="text"
          sx={{ color: (theme) => theme.palette.primary.main, textDecoration: 'inherit' }}
          component="a"
          href={exportPaymentsLink}
        >
          <SvgIcon component={GetAppIcon} sx={{ verticalAlign: 'middle' }} size="small" />
          Export
        </Button> */}
      </GridToolbarContainer>
    );
  }
  // const totalSalesPercentage = ambassadorStats?.sales_count && dashboardStats?.all_time_sales_count &&
  //   Math.floor((ambassadorStats?.sales_count / dashboardStats?.all_time_sales_count) * 100);

  // const totalFiatSalesPercentage = ambassadorStats?.fiat_sales_count && dashboardStats?.fiat_sales_count &&
  //   Math.floor((ambassadorStats?.fiat_sales_count / dashboardStats?.fiat_sales_count) * 100);

  // const totalCryptoSalesPercentage = ambassadorStats?.crypto_sales_count && dashboardStats?.crypto_sales_count &&
  //   Math.floor((ambassadorStats?.crypto_sales_count / dashboardStats?.crypto_sales_count) * 100);

  return (
    <Page title="Marketing: Reseller Sales">
      <Container maxWidth={themeStretch ? false : 'lg'}>
        <HeaderBreadcrumbs
          heading="Resellers Sales"
          links={[
            { name: 'Dashboard', href: PATH_DASHBOARD.root },
            { name: 'Sales', href: PATH_DASHBOARD.sales.paymentList },
            { name: 'Resellers Sales' },
          ]}
        />

        {/* <Card sx={{ mb: 5 }}>
          <Scrollbar>
            <Typography sx={{ ml: 4, mt: 2, textAlign: 'center' }} variant="h3">
              {predefinedFilter?.title ?? 'All'}
            </Typography>
            <Divider orientation="horizontal" sx={{ borderStyle: 'dashed' }} />
            <Stack
              direction="row"
              divider={<Divider orientation="vertical" flexItem sx={{ borderStyle: 'dashed' }} />}
              sx={{ p: 2 }}
            >
              {ambassadorStatsIsLoading || !ambassadorStats ? (
                <CircularProgress sx={{ ml: 4, mt: 2, mb: 2 }} />
              ) : (
                [
                  <InvoiceAnalytic
                    key="1"
                    title={
                      <>
                        Ambassador Sales{' '}
                        <Typography component="span" variant="subtitle2">
                          [count]
                        </Typography>
                      </>
                    }
                    // total={ambassadorStats?.sales_count}
                    // percent={totalSalesPercentage}
                    total={ambassadorStats?.all_time_ambassador_sales}
                    percent={Math.floor(
                      (100 * ambassadorStats?.all_time_ambassador_sales) / ambassadorStats?.all_time_sales_count
                    )}
                    totalUnit="NFTs"
                    icon="ic:round-receipt"
                    color={theme.palette.info.main}
                  />,
                  <InvoiceAnalytic
                    key="2"
                    pricePrefix="€"
                    // totalUnit="NFTs"
                    title={
                      <>
                        Ambassador Sales{' '}
                        <Typography component="span" variant="subtitle2">
                          [€]
                        </Typography>
                      </>
                    }
                    // percent={totalFiatSalesPercentage}
                    // total={ambassadorStats?.fiat_sales_count}
                    // price={ambassadorStats?.fiat_sales_amount}
                    // total={12}
                    percent={Math.floor(
                      (100 * ambassadorStats?.all_time_ambassador_fiat_sales) / ambassadorStats?.all_time_fiat_sales
                    )}
                    price={ambassadorStats?.all_time_ambassador_fiat_sales}
                    icon="eva:checkmark-circle-2-fill"
                    color={theme.palette.success.main}
                  />,
                  <InvoiceAnalytic
                    key="3"
                    // totalUnit="NFTs"
                    pricePostfix="ETH"
                    title={
                      <>
                        Ambassador Sales{' '}
                        <Typography component="span" variant="subtitle2">
                          [ETH]
                        </Typography>
                      </>
                    }
                    // percent={totalCryptoSalesPercentage}
                    // total={ambassadorStats?.crypto_sales_count}
                    // price={ambassadorStats?.crypto_sales_amount}
                    // total={12}
                    price={ambassadorStats?.all_time_ambassador_crypto_sales}
                    percent={Math.floor(
                      (100 * ambassadorStats?.all_time_ambassador_crypto_sales) / ambassadorStats?.all_time_crypto_sales
                    )}
                    icon="eva:clock-fill"
                    color={theme.palette.warning.main}
                  />,
                ]
              )}
            </Stack>
          </Scrollbar>
        </Card> */}

        <Card>
          <Tabs
            allowScrollButtonsMobile
            variant="scrollable"
            scrollButtons="auto"
            value={predefinedFilter.title}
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
                  setPredefinedFilter(pf);
                  apiRef.current.setFilterModel({
                    items: pf.criteria.map((c) => ({
                      value: c.value,
                      columnField: c.column,
                      operator: c.operator,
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
              rows={payments?.results ?? []}
              rowCount={payments?.total_rows}
              columns={paymentsTableMetadata}
              components={{ Toolbar: CustomToolbar }}
              onFilterModelChange={handleFilterChange}
              onSortModelChange={handleSortModelChange}
              rowsPerPageOptions={[25, 50, 100, 200, 1000]}
              getRowId={(row) => row.insert_ts + row.order_id}
            />
          </Box>
        </Card>
      </Container>
    </Page>
  );
}
