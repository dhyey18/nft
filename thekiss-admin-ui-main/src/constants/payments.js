// import Tooltip from '@mui/material/Tooltip';
// import SyncIcon from '@mui/icons-material/Sync';

import { getGridDateOperators, getGridNumericOperators, getGridStringOperators } from '@mui/x-data-grid-pro';
import { CryptoAddress } from '../components/crypto-address/CryptoAddress';
import { CopyableReadableText } from '../components/copyable-readable-text';
import { dateTimeFormatter } from '../utils/date';

const dateFilterOperators = getGridDateOperators().filter((op) => op.value === 'after' || op.value === 'before');
const numericFilterOperators = getGridNumericOperators().filter((op) => op.value === '=');
const stringFilterOperators = getGridStringOperators().filter((op) => op.value === 'contains');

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
    title: 'Only Successful',
    criteria: [
      {
        column: 'fiat_status',
        operator: '=',
        value: 2,
      },
    ],
  },
  {
    title: 'Successful Fiat Payments',
    criteria: [
      {
        column: 'type',
        operator: 'contains',
        value: 'fiat',
      },
      {
        column: 'fiat_status',
        operator: '=',
        value: 2,
      },
    ],
  },
  {
    title: 'Successful Crypto Payments',
    criteria: [
      {
        column: 'type',
        operator: 'contains',
        value: 'crypto',
      },
      {
        column: 'fiat_status',
        operator: '=',
        value: 2,
      },
    ],
  },
  {
    title: 'Successful Referred Payments',
    criteria: [
      {
        column: 'referral_code',
        operator: 'contains',
        value: '*',
      },
      {
        column: 'fiat_status',
        operator: '=',
        value: 2,
      },
    ],
  },
];

export const createPaymentsTableMetadata = ({ enqueueSnackbar }) => [
  {
    headerName: 'Payment Date',
    field: 'payment_ts',
    editable: false,
    type: 'string',
    minWidth: 200,
    filterOperators: dateFilterOperators,
    renderCell: ({ value }) => dateTimeFormatter(value * 1000),
  },
  {
    headerName: 'OrderID',
    field: 'order_id',
    editable: false,
    minWidth: 150,
    type: 'string',
    filterable: true,
    renderCell: ({ value }) => <CopyableReadableText value={value} />,
  },
  {
    headerName: 'PaymentID',
    field: 'fiat_payment_id',
    editable: false,
    minWidth: 150,
    type: 'string',
    filterable: false,
    hide: true,
    renderCell: ({ value }) => <CopyableReadableText value={value} />,
  },
  {
    headerName: 'Referral Code',
    field: 'referral_code',
    editable: false,
    minWidth: 150,
    type: 'string',
    filterable: true,
    filterOperators: stringFilterOperators,
    renderCell: ({ value }) => <CopyableReadableText value={value} />,
  },
  {
    headerName: 'DropID',
    field: 'asset_drop_id',
    minWidth: 120,
    editable: false,
    type: 'string',
    filterable: false,
    hide: true,
  },
  {
    headerName: 'Wallet Address',
    field: 'wallet_address',
    editable: false,
    type: 'string',
    minWidth: 200,
    filterable: true,
    renderCell: ({ value }) => <CryptoAddress address={value} />,
  },
  {
    headerName: 'Email',
    field: 'email',
    minWidth: 250,
    editable: false,
    type: 'string',
    filterable: true,
    renderCell: ({ value }) => <CopyableReadableText value={value} />,
  },
  {
    headerName: 'Chain',
    field: 'chain',
    editable: false,
    type: 'string',
    filterable: false,
    hide: true,
  },
  {
    headerName: 'Type',
    field: 'type',
    editable: false,
    type: 'string',
    filterable: true,
    filterOperators: stringFilterOperators,
    renderCell: ({ value }) => {
      if (value.toLowerCase() === 'fiat') {
        return 'Fiat';
      }
      if (value.toLowerCase() === 'crypto') {
        return 'Crypto';
      }
      return value;
    },
  },
  {
    headerName: 'Nr Tokens',
    field: 'nr_tokens',
    editable: false,
    type: 'string',
    filterable: false,
    sortable: false,
  },
  {
    headerName: 'Price',
    field: 'price',
    editable: false,
    type: 'string',
    filterable: false,
    sortable: false,
    renderCell: (values) => {
      if (values.row.type === 'fiat') {
        return `${values.value} EUR`;
      }
      return `${values.value} ETH`;
    },
  },
  {
    headerName: 'Quote',
    field: 'quote',
    editable: false,
    type: 'string',
    filterable: false,
    hide: true,
  },
  {
    headerName: 'Fiat Details',
    field: 'fiat_payment_details',
    editable: false,
    type: 'string',
    filterable: false,
    hide: true,
  },
  {
    headerName: 'Tx Hash',
    field: 'crypto_tx_hash',
    editable: false,
    type: 'string',
    filterable: false,
    hide: true,
  },
  {
    headerName: 'Fiat Reference',
    field: 'fiat_reference',
    editable: false,
    type: 'string',
    filterable: false,
    hide: true,
  },
  {
    headerName: 'Fiat Status',
    field: 'fiat_status',
    editable: false,
    type: 'number',
    filterable: true,
    filterOperators: numericFilterOperators,
    renderCell: ({ value }) => {
      if (+value === 1) {
        return 'Pending (1)';
      }
      if (+value === 2) {
        return 'Success (2)';
      }
      if (+value === 3) {
        return 'Failed (3)';
      }
      return `UNK (${value})`;
    },
  },
  {
    headerName: 'Fiat Method',
    field: 'method',
    editable: false,
    type: 'string',
    filterable: false,
  },
  {
    headerName: 'RR Agreed?',
    field: 'rr_agreed',
    editable: false,
    type: 'string',
    filterable: false,
  },
  {
    headerName: 'Fiat Status Message',
    field: 'fiat_status_message',
    editable: false,
    type: 'string',
    filterable: false,
    hide: true,
  },
  /* {
    headerName: 'Gas Cost (ETH)',
    field: 'gas_cost',
    editable: false,
    type: 'string',
    filterable: false,
    renderCell: ({value}) => {
      if (!value) {
        return '-';
      }
      return parseFloat(value).toFixed(4);
    },
  }, */
];
