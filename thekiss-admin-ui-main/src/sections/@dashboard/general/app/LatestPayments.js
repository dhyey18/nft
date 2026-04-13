import PropTypes from 'prop-types';
import { useSnackbar } from 'notistack';
import { Box, Card, Button, Divider, CardHeader } from '@mui/material';
import { DataGridPro, useGridApiRef } from '@mui/x-data-grid-pro';
import { Link } from 'react-router-dom';
import { PATH_DASHBOARD } from '../../../../routes/paths';
import Iconify from '../../../../components/Iconify';
import Scrollbar from '../../../../components/Scrollbar';
import { useGetPayments } from '../../../../services/api/payments.service';
import { createPaymentsTableMetadata } from '../../../../constants/payments';

// ----------------------------------------------------------------------

LatestPayments.propTypes = {
  title: PropTypes.string,
  subheader: PropTypes.string,
  tableData: PropTypes.array.isRequired,
  tableLabels: PropTypes.array.isRequired,
};

export default function LatestPayments({ ...other }) {
  const { enqueueSnackbar } = useSnackbar();
  const { payments: latestPayments, isLoading } = useGetPayments({
    pagination: { page: 1, pageSize: 10 },
    filters: [],
  });
  const apiRef = useGridApiRef();
  return (
    <Card {...other}>
      <CardHeader title="Latest Payments" subheader={'fiat/crypto'} sx={{ mb: 3 }} />
      <Box px={2}>
        <Scrollbar>
          <DataGridPro
            autoHeight
            hideFooter
            apiRef={apiRef}
            density="compact"
            loading={isLoading}
            pageSize={10}
            disableSelectionOnClick
            rows={latestPayments?.results ?? []}
            columns={createPaymentsTableMetadata({ enqueueSnackbar })}
            getRowId={(row) => row.insert_ts + row.order_id}
          />
        </Scrollbar>
      </Box>
      <Divider />

      <Box sx={{ p: 2, textAlign: 'right' }}>
        <Button
          component={Link}
          to={PATH_DASHBOARD.sales.paymentList}
          size="small"
          color="inherit"
          endIcon={<Iconify icon={'eva:arrow-ios-forward-fill'} />}
        >
          View All
        </Button>
      </Box>
    </Card>
  );
}
