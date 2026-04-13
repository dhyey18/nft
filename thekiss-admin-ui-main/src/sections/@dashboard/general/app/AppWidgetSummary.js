import PropTypes from 'prop-types';
import ReactApexChart from 'react-apexcharts';
// @mui
import { alpha, useTheme, styled } from '@mui/material/styles';
import { Box, Card, Typography, Stack, CircularProgress } from '@mui/material';
// utils
import { fNumber, fPercent } from '../../../../utils/formatNumber';
// components
import Iconify from '../../../../components/Iconify';

// ----------------------------------------------------------------------

const IconWrapperStyle = styled('div')(({ theme }) => ({
  width: 24,
  height: 24,
  display: 'flex',
  borderRadius: '50%',
  alignItems: 'center',
  justifyContent: 'center',
  color: theme.palette.success.main,
  backgroundColor: alpha(theme.palette.success.main, 0.16),
}));

// ----------------------------------------------------------------------

AppWidgetSummary.propTypes = {
  sx: PropTypes.object,
  icon: PropTypes.node,
  isLoading: PropTypes.bool,
  unitPrefix: PropTypes.string,
  unitPostfix: PropTypes.string,
  title: PropTypes.string.isRequired,
  total: PropTypes.number,
  percent: PropTypes.number,
  chartColor: PropTypes.string,
  chartData: PropTypes.arrayOf(PropTypes.number),
};

export default function AppWidgetSummary({
  sx,
  icon,
  title,
  total,
  percent,
  chartData,
  isLoading,
  chartColor,
  unitPrefix,
  unitPostfix,
  ...other
}) {
  const theme = useTheme();

  const chartOptions = {
    colors: [chartColor],
    chart: { sparkline: { enabled: true } },
    plotOptions: { bar: { columnWidth: '68%', borderRadius: 2 } },
    tooltip: {
      x: { show: false },
      y: {
        formatter: (seriesName) => fNumber(seriesName),
        title: {
          formatter: (seriesName) => `@${seriesName}`,
        },
      },
      marker: { show: false },
    },
  };

  return (
    <Card sx={{ display: 'flex', alignItems: 'center', p: 3, ...sx }} {...other}>
      <Box sx={{ flexGrow: 1 }}>
        <Typography variant="subtitle2" sx={{ minHeight: 44 }}>
          {title}
        </Typography>
        {isLoading ? (
          <CircularProgress />
        ) : (
          <>
            { typeof percent !== 'undefined' && <Stack direction="row" alignItems="center" spacing={1} sx={{ mt: 2, mb: 1 }}>
              <IconWrapperStyle
                sx={{
                  ...(percent < 0 && {
                    color: 'error.main',
                    bgcolor: alpha(theme.palette.error.main, 0.16),
                  }),
                }}
              >
                <Iconify
                  width={16}
                  height={16}
                  icon={percent >= 0 ? 'eva:trending-up-fill' : 'eva:trending-down-fill'}
                />
              </IconWrapperStyle>
              <Typography component="span" variant="subtitle2">
                {percent > 0 && '+'}
                {fPercent(percent)}
              </Typography>
            </Stack>}
            {icon}

            <Typography variant="h3">
              {unitPrefix && (
                <Typography variant="subtitle2" component="span">
                  {unitPrefix}{" "}
                </Typography>
              )}
              {fNumber(total)}
              {unitPostfix && (
                <Typography variant="subtitle2" component="span">
                  {" "}
                  {unitPostfix}
                </Typography>
              )}
            </Typography>
          </>
        )}
      </Box>

      { !isLoading && <ReactApexChart type="bar" series={[{ data: chartData }]} options={chartOptions} width={60} height={36} /> }
    </Card>
  );
}
