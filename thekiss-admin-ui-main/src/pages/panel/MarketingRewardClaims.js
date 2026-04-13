import { useState, useEffect, useMemo } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Card, Container } from '@mui/material';
import {
  DataGridPro,
  GridToolbarColumnsButton,
  GridToolbarContainer,
  GridToolbarDensitySelector,
  GridToolbarFilterButton,
  useGridApiRef,
} from '@mui/x-data-grid-pro';
import { rewardClaimsTableMetadata } from '../../constants/reward-claims';
import { useRewardClaims } from '../../services/api/reward-claims.service';
import { PATH_DASHBOARD } from '../../routes/paths';
import useSettings from '../../hooks/useSettings';
import Page from '../../components/Page';
import HeaderBreadcrumbs from '../../components/HeaderBreadcrumbs';

export default function MarketingRewardClaims() {
  const { themeStretch } = useSettings();

  const navigate = useNavigate();
  const params = new URLSearchParams(useLocation().search);

  const [page, setPage] = useState(params.get('p') ? parseInt(params.get('p'), 10) - 1 : 0);
  const [pageSize, setPageSize] = useState(params.get('ps') ? parseInt(params.get('ps'), 10) : 25);

  // const [filters, setFilters] = useState([]);
  // const [sorting, setSorting] = useState([]);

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

  const { rewardClaims, isLoading } = useRewardClaims({ pagination });

  const apiRef = useGridApiRef();

  function CustomToolbar() {
    return (
      <GridToolbarContainer>
        <GridToolbarColumnsButton />
        <GridToolbarFilterButton />
        <GridToolbarDensitySelector />
      </GridToolbarContainer>
    );
  }
  return (
    <Page title="Marketing: Reward Claims">
      <Container maxWidth={themeStretch ? false : 'lg'}>
        <HeaderBreadcrumbs
          heading="Reward Claims"
          links={[
            { name: 'Dashboard', href: PATH_DASHBOARD.root },
            {
              name: 'Marketing',
              href: PATH_DASHBOARD.marketing.root,
            },
            { name: 'Reward Claims' },
          ]}
        />

        <Card>
          <DataGridPro
            autoHeight
            pagination
            page={page}
            apiRef={apiRef}
            density="compact"
            loading={isLoading}
            pageSize={pageSize}
            // filterMode='server'
            // sortingMode='server'
            paginationMode="server"
            disableSelectionOnClick
            // initialState={initialState}
            onPageChange={(newPage) => {
              if (!isLoading) {
                setPage(newPage);
              }
            }}
            onPageSizeChange={setPageSize}
            rows={rewardClaims?.results ?? []}
            columns={rewardClaimsTableMetadata}
            rowsPerPageOptions={[10, 25, 50, 100]}
            components={{ Toolbar: CustomToolbar }}
            rowCount={rewardClaims?.total_count ?? 0}
            getRowId={(row) => row.insert_ts + row.id}
            // onSortModelChange={handleSortModelChange}
          />
        </Card>
      </Container>
    </Page>
  );
}
