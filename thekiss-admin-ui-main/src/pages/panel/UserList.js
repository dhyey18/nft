import { Link as RouterLink, useLocation, useNavigate } from 'react-router-dom';
import { Box, Card, Button, Container, SvgIcon } from '@mui/material';
import { useCallback, useEffect, useState } from 'react';
import {
  DataGridPro,
  useGridApiRef,
  GridToolbarContainer,
  GridToolbarColumnsButton,
  GridToolbarFilterButton,
  GridToolbarDensitySelector,
} from '@mui/x-data-grid-pro';
import GetAppIcon from '@mui/icons-material/GetApp';
import { profilesTableMetadata } from '../../constants/users';
import { createExportProfilesUrl, useGetProfiles } from '../../services/api/profiles.service';
import { PATH_DASHBOARD } from '../../routes/paths';
import useSettings from '../../hooks/useSettings';
import Page from '../../components/Page';
import Iconify from '../../components/Iconify';
import HeaderBreadcrumbs from '../../components/HeaderBreadcrumbs';
// ----------------------------------------------------------------------

// ----------------------------------------------------------------------

export default function UserList() {
  const { themeStretch } = useSettings();

  const navigate = useNavigate();
  const params = new URLSearchParams(useLocation().search);

  const [page, setPage] = useState(params.get('p') ? parseInt(params.get('p'), 10) - 1 : 0);
  const [pageSize, setPageSize] = useState(params.get('ps') ? parseInt(params.get('ps'), 10) : 50, 10);

  const [filters, setFilters] = useState([]);
  const [sorting, setSorting] = useState([]);

  useEffect(() => {
    navigate(`${window.location.pathname}?p=${page + 1}&ps=${pageSize}`);
  }, [page, pageSize, navigate]);

  // const pagination = useMemo(
  //   () => ({
  //     page,
  //     pageSize,
  //   }),
  //   [page, pageSize]
  // );

  const handleSortModelChange = useCallback((sortModel) => {
    setSorting(sortModel);
  }, []);

  const { profiles, isLoading } = useGetProfiles({
    filters: filters.items,
    pagination: {
      page,
      pageSize,
    },
    sorting,
    onSuccess: () => pageSize,
  });
  const apiRef = useGridApiRef();
  const downloadCsvLink = `${window.servicesURL}/admin${createExportProfilesUrl({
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
          href={downloadCsvLink}
        >
          <SvgIcon component={GetAppIcon} sx={{ verticalAlign: 'middle' }} size="small" />
          Export
        </Button>
      </GridToolbarContainer>
    );
  }

  return (
    <Page title="User: List">
      <Container maxWidth={themeStretch ? false : 'lg'}>
        <HeaderBreadcrumbs
          heading="User List"
          links={[
            { name: 'Dashboard', href: PATH_DASHBOARD.root },
            { name: 'User', href: PATH_DASHBOARD.user.root },
            { name: 'List' },
          ]}
          action={
            <Button
              variant="contained"
              component={RouterLink}
              to={PATH_DASHBOARD.user.new}
              startIcon={<Iconify icon={'eva:plus-fill'} />}
            >
              New User
            </Button>
          }
        />

        <Card>
          <Box sx={{ height: '70vh', width: '100%' }}>
            <DataGridPro
              pagination
              page={page}
              apiRef={apiRef}
              loading={isLoading}
              pageSize={pageSize}
              onPageChange={(newPage) => {
                if (!isLoading) {
                  setPage(newPage);
                }
              }}
              paginationMode="server"
              disableSelectionOnClick
              onPageSizeChange={setPageSize}
              rows={profiles?.results ?? []}
              rowCount={profiles?.total_rows}
              columns={profilesTableMetadata}
              components={{ Toolbar: CustomToolbar }}
              rowsPerPageOptions={[25, 50, 100, 200, 1000]}
              getRowId={(row) => row.email + row.crypto_addresses[0].address}
              density="compact"
              filterMode="server"
              onFilterModelChange={setFilters}
              sortingMode="server"
              onSortModelChange={handleSortModelChange}
            />
          </Box>
        </Card>
      </Container>
    </Page>
  );
}
