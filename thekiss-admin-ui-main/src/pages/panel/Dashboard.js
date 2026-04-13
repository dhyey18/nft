// @mui
import { useTheme } from '@mui/material/styles';
import { Box, Card, CardHeader, Container, Grid, Skeleton } from '@mui/material';
import { DataGridPro, useGridApiRef } from '@mui/x-data-grid-pro';
// import Scrollbar from '../../components/Scrollbar';
import useSettings from '../../hooks/useSettings';
import {
  _appFeatured,
  // _appAuthors, _appInstalled, _appRelated, _appInvoices
} from '../../_mock';
import Page from '../../components/Page';
import {
  // AppWidget,
  AppWelcome,
  AppFeatured,
  // AppTopAuthors,
  // AppTopRelated,
  AppAreaInstalled,
  AppWidgetSummary,
  AppCurrentDownload,
  // AppTopInstalledCountries,
} from '../../sections/@dashboard/general/app';
import { SeoIllustration } from '../../assets';
import { useGetDashboardStats } from '../../services/api/dashboard-stats.service';
import LatestPayments from '../../sections/@dashboard/general/app/LatestPayments';
import SvgIconStyle from '../../components/SvgIconStyle';

export default function Dashboard() {
  const theme = useTheme();
  const { themeStretch } = useSettings();
  const topAmbassadorsApiRef = useGridApiRef();
  const { stats, isLoading } = useGetDashboardStats({ staleTime: 5 * 60 * 1000 });

  return (
    <Page title="Dashboard">
      <Container maxWidth={themeStretch ? false : 'xl'}>
        <Grid container spacing={3}>
          <Grid item xs={12} md={8}>
            <AppWelcome
              title="The Kiss NFT"
              description="Admin Panel"
              img={
                <SeoIllustration
                  sx={{
                    p: 3,
                    width: 360,
                    height: 280,
                    margin: { xs: 'auto', md: 'inherit' },
                  }}
                />
              }
            />
          </Grid>
          <Grid item xs={12} md={4}>
            {isLoading ? <Skeleton /> : <AppFeatured list={_appFeatured} backgroundImage="/assets/TheKiss.jpg" />}
          </Grid>
          <Grid item xs={12}>
            <Grid container spacing={3}>
              <Grid item xs={12} lg={6}>
                <Grid container spacing={3}>
                  <Grid item xs={12} md={6}>
                    <AppWidgetSummary
                      // percent={2.6}
                      isLoading={isLoading}
                      icon={
                        <SvgIconStyle
                          src={`/assets/icons/people.svg`}
                          sx={{ color: (theme) => theme.palette.warning.main }}
                        />
                      }
                      title="All Time Users"
                      unitPostfix="(wallets)"
                      total={stats?.all_time_users}
                      chartColor={theme.palette.primary.main}
                      // chartData={[5, 18, 12, 51, 68, 11, 39, 37, 27, 20]}
                    />
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <AppWidgetSummary
                      // percent={0.2}
                      isLoading={isLoading}
                      icon={
                        <SvgIconStyle
                          src={`/assets/icons/sales.svg`}
                          sx={{ color: (theme) => theme.palette.info.main }}
                        />
                      }
                      title="All Time Sales"
                      unitPostfix="(NFTs)"
                      total={stats?.all_time_sales_count}
                      chartColor={theme.palette.chart.blue[0]}
                      // chartData={[20, 41, 63, 33, 28, 35, 50, 46, 11, 26]}
                    />
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <AppWidgetSummary
                      total={stats?.all_time_crypto_sales}
                      // percent={-0.1}
                      unitPostfix="ETH"
                      isLoading={isLoading}
                      icon={
                        <SvgIconStyle
                          src={`/assets/icons/ethereum.svg`}
                          sx={{ color: (theme) => theme.palette.secondary.main }}
                        />
                      }
                      title="All Time Sales [crypto]"
                      chartColor={theme.palette.chart.red[0]}
                      // chartData={[8, 9, 31, 8, 16, 37, 8, 33, 46, 31]}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <AppWidgetSummary
                      // percent={-0.1}
                      unitPrefix="€"
                      isLoading={isLoading}
                      title="All Time Sales [fiat]"
                      total={stats?.all_time_fiat_sales}
                      icon={
                        <SvgIconStyle
                          src={`/assets/icons/cash.svg`}
                          sx={{ color: (theme) => theme.palette.success.main }}
                        />
                      }
                      chartColor={theme.palette.chart.red[0]}
                      // chartData={[8, 9, 31, 8, 16, 37, 8, 33, 46, 31]}
                    />
                  </Grid>
                </Grid>
              </Grid>
              <Grid item xs={12} lg={6}>
                <Card>
                  <CardHeader title="Top Resellers" subheader={'who has highest sales by referral'} sx={{ mb: 3 }} />
                  <Box px={2}>{/* <Scrollbar /> */}</Box>
                  <Box px={2}>
                    <DataGridPro
                      hideFooter
                      pageSize={10}
                      density="compact"
                      sx={{ height: 298 }}
                      loading={isLoading}
                      disableSelectionOnClick
                      rows={stats?.ambassadors ?? []}
                      apiRef={topAmbassadorsApiRef}
                      columns={[
                        {
                          headerName: 'Name',
                          field: 'name',
                          editable: false,
                          type: 'string',
                          minWidth: 130,
                          flex: 1,
                        },
                        {
                          headerName: 'RefCode',
                          field: 'referral_code',
                          editable: false,
                          minWidth: 150,
                          type: 'string',
                          filterable: false,
                          flex: 1,
                        },
                        {
                          headerName: 'Sales Count',
                          field: 'sales_count',
                          editable: false,
                          minWidth: 150,
                          type: 'string',
                          filterable: false,
                          flex: 1,
                        },
                      ]}
                      getRowId={(row) => row.insert_ts + row.order_id}
                    />
                  </Box>
                </Card>
              </Grid>
            </Grid>
          </Grid>

          <Grid item xs={12} md={6} lg={4}>
            <AppCurrentDownload
              isLoading={isLoading}
              title="Payment Types"
              subheader="(all times)"
              chartColors={[theme.palette.primary.light, theme.palette.primary.dark]}
              chartData={[
                { label: 'Fiat', value: stats?.fiat_sales_count },
                { label: 'Crypto', value: stats?.crypto_sales_count },
              ]}
            />
          </Grid>
          <Grid item xs={12} md={6} lg={8}>
            <AppAreaInstalled
              title="Payments"
              isLoading={isLoading}
              subheader="(+43%) than last month"
              chartLabels={['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Dec']}
              chartData={[
                {
                  year: new Date().getFullYear(),
                  data: [
                    { name: 'Crypto', data: stats?.monthly_payments.crypto },
                    { name: 'Fiat', data: stats?.monthly_payments.fiat },
                  ],
                },
              ]}
            />
          </Grid>

          <Grid item xs={12}>
            <LatestPayments />
          </Grid>
        </Grid>
      </Container>
    </Page>
  );
}
