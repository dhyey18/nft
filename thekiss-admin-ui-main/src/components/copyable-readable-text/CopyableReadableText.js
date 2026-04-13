import { useSnackbar } from 'notistack';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import PropTypes from "prop-types";

export const CopyableReadableText = ({ value }) => {
  const { enqueueSnackbar } = useSnackbar();
  if (!value) {
    return '-';
  }
  return (
    <>
      <span style={{ fontFamily: 'courier' }}>{value}</span>
      <ContentCopyIcon
        style={{
          height: '15px',
          marginTop: '3px',
          cursor: 'pointer'
        }}
        onClick={() => {
          navigator.clipboard.writeText(value);
          enqueueSnackbar(`${value} copied!`, { variant: 'success' });
        }} />
    </>
  );
};

CopyableReadableText.propTypes = {
  value: PropTypes.string,
}