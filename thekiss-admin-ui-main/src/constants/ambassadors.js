import {
  getGridDateOperators,
  getGridNumericOperators,
  getGridStringOperators,
} from '@mui/x-data-grid-pro';
import { CryptoAddress } from '../components/crypto-address/CryptoAddress';
import { CopyableReadableText } from '../components/copyable-readable-text';
import { dateTimeFormatter } from '../utils/date';

const dateFilterOperators =
  getGridDateOperators().filter((op) => op.value === 'after' || op.value === 'before');
const numericFilterOperators =
  getGridNumericOperators().filter((op) => op.value === '=');
const stringFilterOperators =
  getGridStringOperators().filter((op) => op.value === 'contains');

export const Ambassadors = [
  {
    name: 'T-Monet',
    referral_code: 'SEMVGKRSE', // on dev for dev: PBDPEBPEG, production: SEMVGKRSE
  },
];

export const initialState = {
  filter: {
    filterModel: {
      items: [{ columnField: 'referral_code', operatorValue: '=', value: Ambassadors[0].referral_code }],
    },
  },
};


export const predefinedFilters = Ambassadors.map(ambassador => ({
    title: ambassador.name,
    criteria: [
      {
        operator: '=',
        column: 'referral_code',
        value: ambassador.referral_code,
      }
    ]
  }));

export const paymentsTableMetadata =  [
  {
    headerName: 'Payment Date',
    field: 'payment_ts',
    editable: false,
    type: 'string',
    minWidth: 130,
    filterOperators: dateFilterOperators,
    flex: 1,
    renderCell: ({value}) => dateTimeFormatter(value * 1000)
  },
  {
    headerName: 'OrderID',
    field: 'order_id',
    editable: false,
    minWidth: 150,
    type: 'string',
    filterable: false,
    flex: 1,
    renderCell: ({value}) => <CopyableReadableText value={value} />,
  },
  {
    headerName: 'PaymentID',
    field: 'fiat_payment_id',
    editable: false,
    minWidth: 150,
    type: 'string',
    filterable: false,
    hide: true,
    flex: 1,
    renderCell: ({value}) => <CopyableReadableText value={value} />,
  },
  {
    headerName: 'Referral Code',
    field: 'referral_code',
    editable: false,
    minWidth: 150,
    type: 'string',
    filterable: true,
    filterOperators: stringFilterOperators,
    flex: 1,
    renderCell: ({value}) => <CopyableReadableText value={value} />,
  },
  {
    headerName: 'DropID',
    field: 'asset_drop_id',
    editable: false,
    type: 'string',
    filterable: false,
    hide: true,
    flex: 1,
  },
  {
    headerName: 'Wallet Address',
    field: 'wallet_address',
    editable: false,
    type: 'string',
    minWidth: 130,
    filterable: false,
    flex: 1,
    renderCell: ({value}) => <CryptoAddress address={value} />
  },
  {
    headerName: 'Chain',
    field: 'chain',
    editable: false,
    type: 'string',
    filterable: false,
    hide: true,
    flex: 1,
  },
  {
    headerName: 'Type',
    field: 'type',
    editable: false,
    type: 'string',
    filterable: true,
    filterOperators: stringFilterOperators,
    flex: 1,
    renderCell: ({value}) => {
      if (value.toLowerCase() === 'fiat') {
        return 'Fiat';
      }
      if (value.toLowerCase() === 'crypto') {
        return 'Crypto';
      }
      return value;
    }
  },
  {
    headerName: 'Nr Tokens',
    field: 'nr_tokens',
    editable: false,
    type: 'string',
    filterable: false,
    flex: 1,
    sortable: false,
  },
  {
    headerName: 'Price',
    field: 'price',
    editable: false,
    type: 'string',
    filterable: false,
    flex: 1,
    sortable: false,
    renderCell: (values) => {
      if (values.row.type === 'fiat') {
        return `${values.value} EUR`;
      } 
        return `${values.value} ETH`;
      
    }
  },
  {
    headerName: 'Quote',
    field: 'quote',
    editable: false,
    type: 'string',
    filterable: false,
    hide: true,
    flex: 1,
  },
  {
    headerName: 'Fiat Details',
    field: 'fiat_payment_details',
    editable: false,
    type: 'string',
    filterable: false,
    hide: true,
    flex: 1,
  },
  {
    headerName: 'Tx Hash',
    field: 'crypto_tx_hash',
    editable: false,
    type: 'string',
    filterable: false,
    hide: true,
    flex: 1,
  },
  {
    headerName: 'Fiat Reference',
    field: 'fiat_reference',
    editable: false,
    type: 'string',
    flex: 1,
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
    flex: 1,
    renderCell: ({value}) => {
      if (+value === 1) {
        return 'Pending (1)';
      }
      if (+value === 2) {
        return 'Success (2)';
      }
      if (+value === 3) {
        return 'Failed (3)';
      }
      return `Unknown (${value})`;
    }
  },
  {
    headerName: 'Fiat Method',
    field: 'method',
    editable: false,
    type: 'string',
    filterable: false,
    flex: 1,
    hide: true,
  },
  {
    headerName: 'Fiat Status Message',
    field: 'fiat_status_message',
    editable: false,
    type: 'string',
    filterable: false,
    hide: true,
    flex: 1,
  },
  /* {
    headerName: 'Gas Cost (ETH)',
    field: 'gas_cost',
    editable: false,
    type: 'string',
    filterable: false,
    flex: 1,
    renderCell: ({value}) => {
      if (!value) {
        return '-';
      }
      return parseFloat(value).toFixed(4);
    },
  }, */
];
