import { useState } from 'react';
import { Card, Button, Container } from '@mui/material';
import { useQueryClient } from 'react-query';
import { DataGridPro } from '@mui/x-data-grid-pro';
import { useMutateCreateRewardDef, useMutateRewardDef, useRewardDefs } from '../../services/api/reward-defs.service';
import { FormFromColumns } from '../../components/form-from-columns';
import { rewardDefsTableMetadata } from '../../constants/reward-definitions';
import { PATH_DASHBOARD } from '../../routes/paths';
import useSettings from '../../hooks/useSettings';
import Page from '../../components/Page';
import HeaderBreadcrumbs from '../../components/HeaderBreadcrumbs';

export default function MarketingRewardClaims() {
  const { themeStretch } = useSettings();
  const { rewardDefs, isLoading } = useRewardDefs();
  const queryClient = useQueryClient();
  const { mutateRewardDefAsync } = useMutateRewardDef();
  const { mutateCreateRewardDefAsync } = useMutateCreateRewardDef();
  const [isAddingNewRow, setIsAddingNewRow] = useState(false);

  const handleEditRow = async (newData, oldData) => {
    try {
      const resp = await mutateRewardDefAsync({ ...newData, id: oldData.id });
      queryClient.invalidateQueries(['rewardDefs']);
      return resp?.results;
    } catch (err) {
      console.log(err);
      return oldData;
    }
  };

  const handleCreateRow = async (newRowData) => {
    try {
      const resp = await mutateCreateRewardDefAsync(newRowData);
      setIsAddingNewRow(false);
      queryClient.invalidateQueries(['rewardDefs']);
      return resp?.results;
    } catch (err) {
      console.log(err);
      return null;
    }
  };

  return (
    <Page title="Marketing: Reward Definitions">
      <Container maxWidth={themeStretch ? false : 'lg'}>
        <HeaderBreadcrumbs
          heading="Reward Definitions"
          links={[
            { name: 'Dashboard', href: PATH_DASHBOARD.root },
            {
              name: 'Marketing',
              href: PATH_DASHBOARD.marketing.root,
            },
            { name: 'Reward Definitions' },
          ]}
          action={
            isAddingNewRow ? undefined : (
              <Button variant="contained" sx={{ mb: 3 }} onClick={() => setIsAddingNewRow(true)}>
                Add New...
              </Button>
            )
          }
        />

        <Card>
          {isAddingNewRow && (
            <FormFromColumns
              onSubmit={handleCreateRow}
              columns={rewardDefsTableMetadata}
              onCancel={() => setIsAddingNewRow(false)}
            />
          )}
          <DataGridPro
            rows={rewardDefs ?? []}
            pageSize={10}
            // onCellEditCommit={handleTableEdit}
            // onCellEditStart={console.log}
            checkboxSelection
            columns={rewardDefsTableMetadata}
            disableSelectionOnClick
            rowsPerPageOptions={[5]}
            autoHeight
            processRowUpdate={handleEditRow}
            experimentalFeatures={{ newEditingApi: true }}
            onProcessRowUpdateError={console.log}
            loading={isLoading}
          />
        </Card>
      </Container>
    </Page>
  );
}
