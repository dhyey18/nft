import { useSnackbar } from 'notistack';
import LaunchIcon from '@mui/icons-material/Launch';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import PropTypes from 'prop-types';

export const CryptoAddress = ({ address, label }) => {
  const { enqueueSnackbar } = useSnackbar();

  const getEtherscanLink = (chain, network) => {
    if (chain === 'ethereum') {
      if (network === 'mainnet') {
        return `https://etherscan.io/address/${address}`;
      } if (network === 'rinkeby') {
        return `https://rinkeby.etherscan.io/address/${address}`;
      } if (network === 'goerli') {
        return `https://goerli.etherscan.io/address/${address}`;
      }
    }
    return 'wrong-chain-network';
  };

  if (!address) {
    return '-';
  }
  const shortenedAddress =
    label ||
    address.length > 5 
    ? `${ address.slice(0, 7) }...${ address.slice(-5) }`
    : address;
  return (
    <span style={{ fontFamily: 'courier'}}>
      {shortenedAddress}
      <a target='_blank' href={
        getEtherscanLink(
          window.SKEPTIC_CONNECT_CHAIN.toLowerCase(),
          window.SKEPTIC_CONNECT_NETWORK.toLowerCase(),
        )
      } style={{ color: 'white' }} rel="noreferrer">
        <LaunchIcon style={{ paddingTop: '10px' }} />
      </a>
      <ContentCopyIcon style={{ paddingTop: '10px', cursor: 'pointer' }} onClick={ () => {
        navigator.clipboard.writeText(address);
        enqueueSnackbar(`${address} copied!`, { variant: 'success' });
      }} />
    </span>
  );
};

CryptoAddress.propTypes = {
  address: PropTypes.string,
  label: PropTypes.string,
}
