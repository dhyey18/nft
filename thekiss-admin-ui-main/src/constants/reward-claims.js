import Tooltip from '@mui/material/Tooltip';
import { CryptoAddress } from '../components/crypto-address/CryptoAddress';

export const rewardClaimsTableMetadata =  [
  {
    headerName: 'ID',
    field: 'id',
    editable: false,
    type: 'string',
    hide: true,
    flex: 1,
  },
  {
    headerName: 'Insert Date',
    field: 'insert_ts',
    editable: false,
    type: 'string',
    hide: false,
    filterable: true,
    flex: 1,
    renderCell: ({value}) => new Date(parseInt(value, 10)).toUTCString(),
  },
  {
    headerName: 'Wallet Address',
    field: 'wallet_address',
    editable: false,
    type: 'string',
    hide: false,
    flex: 1,
    renderCell: ({value}) => <CryptoAddress address={value} />,
  },
  {
    headerName: 'Reward Code',
    field: 'reward_code',
    editable: false,
    type: 'string',
    hide: false,
    flex: 1,
  },
  {
    headerName: 'Status',
    field: 'status',
    editable: false,
    type: 'string',
    hide: false,
    flex: 1,
  },
  {
    headerName: 'Logs',
    field: 'logs',
    editable: false,
    type: 'string',
    hide: false,
    flex: 1,
    renderCell: ({value}) => {
      const logsStr = value.map((log) => {
        const tokens = log.split(':');
        if (tokens.length === 1) {
          return log;
        }
        return `${new Date(parseInt(tokens[0], 10)).toUTCString()}: ${tokens[1]}`;
      }).join('\n');
      return (
        <Tooltip title={logsStr}>
          <span>{logsStr}</span>
        </Tooltip>
      );
    },
  },
  {
    headerName: 'Postal Address ID',
    field: 'postal_address_id',
    editable: false,
    type: 'string',
    hide: true,
    flex: 1,
  },
  {
    headerName: 'Address',
    field: 'address',
    editable: false,
    type: 'string',
    hide: false,
    flex: 1,
    renderCell: ({value}) => {
      const address = `${value.fields.name_line}, ${value.fields.thoroughfare}, ${value.fields.premise}, ${value.fields.postal_code}, ${value.fields.locality}, ${value.fields.country_code}`;
      return (
        <Tooltip title={address}>
          <span>{address}</span>
        </Tooltip>
      );
    },
  },
  {
    headerName: 'Last Update Date',
    field: 'last_update_ts',
    editable: false,
    type: 'string',
    hide: false,
    flex: 1,
    renderCell: ({value}) => new Date(parseInt(value, 10)).toUTCString(),
  },
];
