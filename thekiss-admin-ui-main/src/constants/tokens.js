import Tooltip from '@mui/material/Tooltip';
import ExtensionIcon from '@mui/icons-material/Extension';
import FormatShapesIcon from '@mui/icons-material/FormatShapes';
import SailingIcon from '@mui/icons-material/Sailing';
import DataObjectIcon from '@mui/icons-material/DataObject';
import SyncIcon from '@mui/icons-material/Sync';
import { CryptoAddress } from '../components/crypto-address/CryptoAddress';

export const createTokensTableMetadata = ({ enqueueSnackbar, mutateSyncTokenAsync }) => [
  {
    headerName: 'Token Id',
    field: 'token_id',
    editable: false,
    minWidth: 50,
    type: 'string',
    filterable: true,
    flex: 1,
    sortable: false,
  },
  {
    headerName: 'Ordinal',
    field: 'ordinal',
    editable: false,
    minWidth: 50,
    type: 'string',
    filterable: true,
    flex: 1,
    sortable: false,
    renderCell: ({ value }) => value || '-',
  },
  {
    headerName: 'Row x Column',
    field: 'x',
    editable: false,
    minWidth: 50,
    type: 'string',
    filterable: false,
    flex: 1,
    sortable: false,
    renderCell: ({ row }) => {
      if (row.x === undefined || row.y === undefined) {
        return '-';
      }
      return `${row.x} x ${row.y}`;
    },
  },
  {
    headerName: 'Owner',
    field: 'owner_of',
    editable: false,
    minWidth: 130,
    type: 'string',
    filterable: true,
    flex: 1,
    sortable: false,
    renderCell: ({ value }) => {
      if (value.toLowerCase() === '0x54442d0a5849ac1cfedd78f892154328f2c5b238') {
        return <CryptoAddress address={value} label="Contract" />;
      }
      return <CryptoAddress address={value} />;
    },
  },
  {
    headerName: 'Email',
    field: 'email',
    editable: false,
    minWidth: 130,
    type: 'string',
    filterable: true,
    flex: 1,
    sortable: false,
  },
  {
    headerName: 'Contents & Operations',
    field: 'tile',
    editable: false,
    minWidth: 50,
    type: 'image',
    filterable: false,
    flex: 1,
    sortable: false,
    renderCell: ({ row }) => (
        <>
          {row.tile && (
            <a
              target="_blank"
              href={row.tile}
              style={{
                textDecoration: 'none',
                color: 'gray',
                marginRight: '10px',
              }}
              rel="noreferrer"
            >
              <Tooltip title="150x150 Tile">
                <ExtensionIcon />
              </Tooltip>
            </a>
          )}
          {row.nft && (
            <a
              target="_blank"
              href={row.nft}
              style={{
                textDecoration: 'none',
                color: 'gray',
                marginRight: '10px',
              }}
              rel="noreferrer"
            >
              <Tooltip title="NFT">
                <FormatShapesIcon />
              </Tooltip>
            </a>
          )}
          <a
            target="_blank"
            href={`https://opensea.io/assets/ethereum/0x54442d0a5849ac1cfedd78f892154328f2c5b238/${row.token_id}`}
            style={{
              textDecoration: 'none',
              color: 'gray',
              marginRight: '10px',
            }}
            rel="noreferrer"
          >
            <Tooltip title="Opensea">
              <SailingIcon />
            </Tooltip>
          </a>
          <a
            target="_blank"
            href={row.token_uri}
            style={{
              textDecoration: 'none',
              color: 'gray',
              marginRight: '10px',
            }}
            rel="noreferrer"
          >
            <Tooltip title="Token URI">
              <DataObjectIcon />
            </Tooltip>
          </a>
          <button
            type="button"
            style={{
              textDecoration: 'none',
              color: 'gray',
              cursor: 'pointer',
            }}
            onClick={async () => {
              try {
                console.log(row.token_id);
                await mutateSyncTokenAsync(row.token_id);
                enqueueSnackbar(
                  'Sync request is sent! It takes a few minutes to sync. Please refresh in a few minutes.',
                  { variant: 'success' }
                );
              } catch (e) {
                enqueueSnackbar(e.toString(), { variant: 'error' });
              }
            }}
          >
            <Tooltip title="Sync">
              <SyncIcon />
            </Tooltip>
          </button>
        </>
      ),
  },
];
