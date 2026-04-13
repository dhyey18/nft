import Web3 from 'web3';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Box, Card, Tabs, Tab, Button, Divider, Container, SvgIcon } from '@mui/material';
import { useSnackbar } from 'notistack';
import { useSkeptic } from '@arteq-tech/skeptic-connect';

import GetAppIcon from '@mui/icons-material/GetApp';
import {
  GridToolbarColumnsButton,
  GridToolbarContainer,
  GridToolbarDensitySelector,
  GridToolbarFilterButton,
  useGridApiRef,
  DataGridPro,
} from '@mui/x-data-grid-pro';
import {
  createGetPaymentsSummaryUrl,
  createGetPaymentsUrl,
  useGetPayments,
  useMutateUpdateMintFiatTx,
} from '../../services/api/payments.service';
import { useLastRevealedTokenId, useNrOfReservedTokens } from '../../services/api/reveal.service';
import { PATH_DASHBOARD } from '../../routes/paths';
import useSettings from '../../hooks/useSettings';
import Page from '../../components/Page';
import HeaderBreadcrumbs from '../../components/HeaderBreadcrumbs';
import { predefinedFilters, initialState, createPaymentsTableMetadata } from '../../constants/payments';
import { useHttp } from '../../services/api/http.service';

export default function PaymentsList() {
  const navigate = useNavigate();
  const { themeStretch } = useSettings();
  const params = new URLSearchParams(useLocation().search);

  const { enqueueSnackbar } = useSnackbar();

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
    setFilters({
      items: newFilters.items.map((f) =>
        f.columnField === 'payment_ts' ? { ...f, value: Number(new Date(f.value)) / 1000 } : f
      ),
    });
  };

  const handleSortModelChange = useCallback((sortModel) => {
    setSorting(sortModel);
  }, []);

  const { payments, refetchPayments, isLoading } = useGetPayments({
    filters: filters.items,
    pagination,
    sorting,
    onSuccess: () => pageSize,
  });
  const apiRef = useGridApiRef();
  const exportPaymentsLink = `${window.servicesURL}/admin${createGetPaymentsUrl({
    filters: filters.items,
    sorting,
  })}&export=csv`;
  const exportPaymentsSummaryLink = `${window.servicesURL}/admin${createGetPaymentsSummaryUrl()}`;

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
        <Button
          size="small"
          variant="text"
          sx={{ color: (theme) => theme.palette.primary.main, textDecoration: 'inherit' }}
          component="a"
          href={exportPaymentsSummaryLink}
          target="_blank"
          rel="noopener noreferrer"
        >
          <SvgIcon component={GetAppIcon} sx={{ verticalAlign: 'middle' }} size="small" />
          Payments Summary
        </Button>
      </GridToolbarContainer>
    );
  }

  const { provider, account } = useSkeptic({
    onSuccess: (msg) => enqueueSnackbar(msg, { variant: 'success' }),
    onFail: (msg) => enqueueSnackbar(msg, { variant: 'error' }),
  });

  const { lastRevealedTokenId, refetch: refetchLastRevealedTokenId } = useLastRevealedTokenId();

  const { nrOfReservedTokens } = useNrOfReservedTokens({ provider, account });

  const { mutateUpdateMintFiatTxAsync } = useMutateUpdateMintFiatTx();
  const handleMintFiat = async (row) => {
    console.log({ row });
    const abi = `
      [
        {
          "inputs": [
            {
              "internalType": "address[]",
              "name": "accounts",
              "type": "address[]"
            },
            {
              "internalType": "uint256[]",
              "name": "listOfNrOfTokensToReserve",
              "type": "uint256[]"
            }
          ],
          "name": "reserveTokensForAccounts",
          "outputs": [],
          "stateMutability": "nonpayable",
          "type": "function"
        }
      ]
    `;
    const web3 = new Web3(provider);
    web3.eth.handleRevert = true;
    const contractObj = new web3.eth.Contract(JSON.parse(abi), '0x54442d0a5849AC1CFedd78F892154328f2c5b238');
    const args = [[row.wallet_address], [row.nr_tokens]];
    console.log({ args });
    const promise = contractObj.methods.reserveTokensForAccounts(...args).send({ from: account });
    let txHash;
    promise
      .on('transactionHash', (rTxHash) => {
        txHash = rTxHash;
        console.log(rTxHash);
      })
      .on('error', (err) => {
        enqueueSnackbar(`${err}`, { variant: 'error' });
      })
      .then(async (receipt) => {
        console.log(receipt);
        await mutateUpdateMintFiatTxAsync({
          orderId: row.order_id,
          txHash,
        });
        await refetchPayments();
      })
      .catch((err) => {
        enqueueSnackbar(`${err}`, { variant: 'error' });
      });
  };

  const http = useHttp();
  const handleReveal = async () => {
    const resp = await http.get(`/reveal/random-token-ordinals/${nrOfReservedTokens - lastRevealedTokenId}`);
    console.log({ d: resp });
    const abi = `
      [
        {
          "inputs": [
            {
              "internalType": "uint256[]",
              "name": "tokenIds",
              "type": "uint256[]"
            },
            {
              "internalType": "string[]",
              "name": "newTokenURIs",
              "type": "string[]"
            }
          ],
          "name": "updateTokenURIs",
          "outputs": [],
          "stateMutability": "nonpayable",
          "type": "function"
        }
      ]
    `;
    const web3 = new Web3(provider);
    web3.eth.handleRevert = true;
    const contractObj = new web3.eth.Contract(JSON.parse(abi), '0x54442d0a5849AC1CFedd78F892154328f2c5b238');
    const args = [
      resp.token_ordinals.map((to) => to.token_id),
      resp.token_ordinals.map((to) => `https://arteq.mypinata.cloud/ipfs/${to.hash}`),
    ];
    console.log({ args });
    const tokenOrdinals = {};
    resp.token_ordinals.forEach((to) => {
      tokenOrdinals[to.token_id] = to.ordinal;
    });
    console.log({ tokenOrdinals });
    const promise = contractObj.methods.updateTokenURIs(...args).send({ from: account });
    promise
      .on('transactionHash', (rTxHash) => {
        console.log(rTxHash);
      })
      .on('error', (err) => {
        enqueueSnackbar(`${err}`, { variant: 'error' });
      })
      .then(async (receipt) => {
        console.log(receipt);
        await http.post('/reveal/update-token-mapping', {
          token_ordinals: tokenOrdinals,
        });
        await refetchLastRevealedTokenId();
        enqueueSnackbar('Tokens are revealed', { variant: 'success' });
      })
      .catch((err) => {
        enqueueSnackbar(`${err}`, { variant: 'error' });
      });
  };

  return (
    <Page title="Payments">
      <Container maxWidth={themeStretch ? false : 'lg'}>
        <HeaderBreadcrumbs
          heading="Payments"
          links={[
            { name: 'Dashboard', href: PATH_DASHBOARD.root },
            { name: 'Payment List', href: PATH_DASHBOARD.sales.paymentList },
            { name: 'List' },
          ]}
        />
        <h4>Nr Of Minted Tokens: {nrOfReservedTokens}</h4>
        <h4>Last Revealed Token ID: {lastRevealedTokenId}</h4>
        <h4>Number of tokens waiting to be revealed: {nrOfReservedTokens - lastRevealedTokenId}</h4>
        {nrOfReservedTokens - lastRevealedTokenId > 0 && (
          <button
            type="button"
            style={{
              textDecoration: 'none',
              color: 'gray',
              cursor: 'pointer',
              padding: '5px',
            }}
            onClick={handleReveal}
          >
            Reveal
          </button>
        )}

        <Card sx={{ mt: 5 }}>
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
                  setPredefinedFilter(pf.title);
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
              rows={payments?.results ?? []}
              rowCount={payments?.total_rows}
              columns={[
                ...createPaymentsTableMetadata({ enqueueSnackbar }),
                {
                  headerName: 'Fiat Mint Tx',
                  field: 'type2',
                  editable: false,
                  sortable: false,
                  renderCell: ({ value, row }) => {
                    if (row.type !== 'fiat') {
                      return '-';
                    }
                    // all successful fiat payments after 26 Nov 2023 00:00:00
                    if (
                      row.type === 'fiat' &&
                      +row.fiat_status === 2 &&
                      +row.payment_ts > 1700956800 &&
                      (!row.mint_tx || `${row.mint_tx}` === '')
                    ) {
                      return (
                        <button
                          type="button"
                          style={{
                            textDecoration: 'none',
                            color: 'gray',
                            cursor: 'pointer',
                            padding: '5px',
                          }}
                          onClick={() => {
                            handleMintFiat(row);
                          }}
                        >
                          Mint
                        </button>
                      );
                    }
                    return row.mint_tx;
                  },
                },
              ]}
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
