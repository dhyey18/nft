import {
  getGridDateOperators,
  getGridNumericOperators,
} from '@mui/x-data-grid-pro';
import { CryptoAddress } from '../components/crypto-address/CryptoAddress';
import { CopyableReadableText } from '../components/copyable-readable-text';
import { dateTimeFormatter } from '../utils/date';

const dateFilterOperators =
  getGridDateOperators().filter((op) => op.value === 'after' || op.value === 'before');
const numericFilterOperators =
  getGridNumericOperators().filter((op) => op.value === '=');

export const initialState = {
  /* filter: {
    filterModel: {
      items: [{ columnField: 'fiat_status', operatorValue: '=', value: '2' }],
    },
  }, */
};

export const predefinedFilters = [
  {
    title: 'All',
    criteria: [],
  },
  {
    title: 'Unused Tickets',
    criteria: [
      {
        column: 'redeemed',
        operator: '=',
        value: false,
      }
    ],
  },
  {
    title: 'Used Tickets',
    criteria: [
      {
        column: 'redeemed',
        operator: '=',
        value: true,
      }
    ],
  },
  {
    title: 'Disabled Tickets',
    criteria: [
      {
        column: 'disabled',
        operator: '=',
        value: true,
      },
    ],
  },
  {
    title: 'Expired Tickets',
    criteria: [
      {
        column: 'expire_ts',
        operator: 'before',
        value: new Date().toISOString().split('T')[0],
      },
    ],
  },
];

export const ticketsTableMetadata =  [
  {
    headerName: 'Code',
    field: 'code',
    editable: false,
    type: 'string',
    minWidth: 200,
    renderCell: ({value}) => <CopyableReadableText value={value} />,
  },
  {
    headerName: 'Owner Address',
    field: 'owner_address',
    editable: false,
    type: 'string',
    minWidth: 200,
    filterable: true,
    renderCell: ({value}) => <CryptoAddress address={value} />,
  },
  {
    headerName: 'Valid From',
    field: 'valid_from_ts',
    editable: false,
    type: 'string',
    minWidth: 200,
    filterOperators: dateFilterOperators,
    renderCell: ({value}) => dateTimeFormatter(value * 1000)
  },
  {
    headerName: 'Expires On',
    field: 'expire_ts',
    editable: false,
    type: 'string',
    minWidth: 200,
    filterOperators: dateFilterOperators,
    renderCell: ({value}) => dateTimeFormatter(value * 1000)
  },
  {
    headerName: 'Redeemed',
    field: 'redeemed',
    editable: false,
    minWidth: 150,
    type: 'boolean',
    filterable: true,
  },
  {
    headerName: 'Disabled',
    field: 'disabled',
    editable: false,
    minWidth: 150,
    type: 'string',
    filterable: true,
    filterOperators: numericFilterOperators,
  },
  {
    headerName: 'Remarks',
    field: 'remarks',
    minWidth: 120,
    editable: false,
    type: 'string',
    filterable: false,
  },
];
