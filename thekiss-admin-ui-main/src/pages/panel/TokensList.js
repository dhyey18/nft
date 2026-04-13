import { useCallback, useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
// import { useTheme } from '@mui/material/styles';
import { Box, Card, Button, Container, SvgIcon } from '@mui/material';

import GetAppIcon from '@mui/icons-material/GetApp';
import {
  DataGridPro,
  useGridApiRef,
  GridToolbarContainer,
  GridToolbarFilterButton,
  GridToolbarColumnsButton,
  GridToolbarDensitySelector,
} from '@mui/x-data-grid-pro';
import { useSnackbar } from 'notistack';
import { createTokensTableMetadata } from '../../constants/tokens';
import { createExportTokensUrl, useGetTokens, useMutateSyncToken } from '../../services/api/tokens.service';
import { PATH_DASHBOARD } from '../../routes/paths';
import Page from '../../components/Page';
// import Scrollbar from '../../components/Scrollbar';
import HeaderBreadcrumbs from '../../components/HeaderBreadcrumbs';
// import InvoiceAnalytic from '../../sections/@dashboard/invoice/InvoiceAnalytic';
import useSettings from '../../hooks/useSettings';

export default function TokensList() {
  // const theme = useTheme();
  const { enqueueSnackbar } = useSnackbar();
  const { mutateSyncTokenAsync } = useMutateSyncToken();
  const { themeStretch } = useSettings();
  const navigate = useNavigate();
  const params = new URLSearchParams(useLocation().search);

  const [page, setPage] = useState(params.get('p') ? parseInt(params.get('p'), 10) - 1 : 0);
  const [pageSize, setPageSize] = useState(params.get('ps') ? parseInt(params.get('ps'), 10) : 50);

  const [filters, setFilters] = useState([]);
  const [sorting, setSorting] = useState([]);

  useEffect(() => {
    navigate(`${window.location.pathname}?p=${page + 1}&ps=${pageSize}`);
  }, [page, pageSize, navigate]);

  const handleSortModelChange = useCallback((sortModel) => {
    setSorting(sortModel);
  }, []);

  const { tokens, isLoading } = useGetTokens({
    filters: filters.items,
    pagination: {
      page,
      pageSize,
    },
    sorting,
    onSuccess: () => pageSize,
  });
  const apiRef = useGridApiRef();
  const downloadCsvLink = `${window.servicesURL}/admin${createExportTokensUrl({
    filters: filters.items,
    sorting,
    sendSkepticToken: true,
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
          href={downloadCsvLink}
        >
          <SvgIcon component={GetAppIcon} sx={{ verticalAlign: 'middle' }} size="small" />
          Export
        </Button>
      </GridToolbarContainer>
    );
  }
  return (
    <Page title="Tokens">
      <Container maxWidth={themeStretch ? false : 'lg'}>
        <HeaderBreadcrumbs
          heading="Tokens"
          links={[
            { name: 'Dashboard', href: PATH_DASHBOARD.root },
            { name: 'Tokens', href: PATH_DASHBOARD.tokens.root },
            { name: 'List' },
          ]}
        />

        <Card>
          <Box sx={{ height: '70vh', width: '100%' }}>
            <DataGridPro
              pagination
              page={page}
              apiRef={apiRef}
              density="compact"
              filterMode="server"
              loading={isLoading}
              pageSize={pageSize}
              sortingMode="server"
              paginationMode="server"
              disableSelectionOnClick
              onPageChange={(newPage) => {
                if (!isLoading) {
                  setPage(newPage);
                }
              }}
              rows={tokens?.results ?? []}
              rowCount={tokens?.total_rows}
              columns={createTokensTableMetadata({ mutateSyncTokenAsync, enqueueSnackbar })}
              onPageSizeChange={setPageSize}
              getRowId={(row) => row.token_id}
              onFilterModelChange={setFilters}
              components={{ Toolbar: CustomToolbar }}
              onSortModelChange={handleSortModelChange}
              rowsPerPageOptions={[25, 50, 100, 200, 1000]}
            />
          </Box>
        </Card>
      </Container>
    </Page>
  );
}
