import { useState } from 'react';
import Web3 from 'web3';
import {
  Box,
  Card,
  Button,
  Container,
  TextField,
  Typography,
  Alert,
  CircularProgress,
  Divider,
  Stack,
} from '@mui/material';
import { useSnackbar } from 'notistack';
import { useSkeptic } from '@arteq-tech/skeptic-connect';
import Page from '../../components/Page';
import HeaderBreadcrumbs from '../../components/HeaderBreadcrumbs';
import useSettings from '../../hooks/useSettings';
import { PATH_DASHBOARD } from '../../routes/paths';

const UPDATE_TOKEN_URIS_ABI = [
  {
    inputs: [
      { internalType: 'uint256[]', name: 'tokenIds', type: 'uint256[]' },
      { internalType: 'string[]', name: 'newTokenURIs', type: 'string[]' },
    ],
    name: 'updateTokenURIs',
    outputs: [],
    stateMutability: 'nonpayable',
    type: 'function',
  },
];

const TOKEN_URI_ABI = [
  {
    inputs: [{ internalType: 'uint256', name: 'tokenId', type: 'uint256' }],
    name: 'tokenURI',
    outputs: [{ internalType: 'string', name: '', type: 'string' }],
    stateMutability: 'view',
    type: 'function',
  },
];

export default function Reveal() {
  const { themeStretch } = useSettings();
  const { enqueueSnackbar } = useSnackbar();

  const { provider, account } = useSkeptic({
    onSuccess: (msg) => enqueueSnackbar(msg, { variant: 'success' }),
    onFail: (msg) => enqueueSnackbar(msg, { variant: 'error' }),
  });

  const contractAddress = window.artDropContract || '0xbaE9aEd31208c52B1a3bE6752880C9407b3cdADC';

  // Reveal form state
  const [tokenIds, setTokenIds] = useState('');
  const [ipfsUri, setIpfsUri] = useState('');
  const [revealing, setRevealing] = useState(false);
  const [revealTxHash, setRevealTxHash] = useState('');

  // Check state
  const [checkTokenId, setCheckTokenId] = useState('');
  const [currentUri, setCurrentUri] = useState('');
  const [checking, setChecking] = useState(false);

  const parseTokenIds = () => {
    return tokenIds
      .split(/[\s,]+/)
      .map((s) => s.trim())
      .filter(Boolean)
      .map(Number)
      .filter((n) => !Number.isNaN(n) && n > 0);
  };

  const handleReveal = async () => {
    if (!provider || !account) {
      enqueueSnackbar('Please connect your wallet first', { variant: 'error' });
      return;
    }

    const ids = parseTokenIds();
    if (ids.length === 0) {
      enqueueSnackbar('Enter at least one token ID', { variant: 'warning' });
      return;
    }
    if (!ipfsUri.trim()) {
      enqueueSnackbar('Enter an IPFS URI', { variant: 'warning' });
      return;
    }

    // Each token ID can have its own URI, or all share the same one
    // If only one URI is provided, apply it to all token IDs
    const uriLines = ipfsUri.split('\n').map((s) => s.trim()).filter(Boolean);
    const uris =
      uriLines.length === ids.length
        ? uriLines
        : ids.map(() => uriLines[0]);

    setRevealing(true);
    setRevealTxHash('');
    try {
      const web3 = new Web3(provider);
      web3.eth.handleRevert = true;
      const contract = new web3.eth.Contract(UPDATE_TOKEN_URIS_ABI, contractAddress);

      const promise = contract.methods.updateTokenURIs(ids, uris).send({ from: account });

      promise
        .on('transactionHash', (hash) => {
          setRevealTxHash(hash);
          enqueueSnackbar(`Transaction submitted: ${hash.slice(0, 18)}…`, { variant: 'info' });
        })
        .on('error', (err) => {
          enqueueSnackbar(`Transaction error: ${err?.message ?? err}`, { variant: 'error' });
          setRevealing(false);
        })
        .then(() => {
          enqueueSnackbar(`Token(s) revealed successfully!`, { variant: 'success' });
          setRevealing(false);
        })
        .catch((err) => {
          enqueueSnackbar(`${err?.message ?? err}`, { variant: 'error' });
          setRevealing(false);
        });
    } catch (err) {
      enqueueSnackbar(`${err?.message ?? err}`, { variant: 'error' });
      setRevealing(false);
    }
  };

  const handleCheckUri = async () => {
    if (!provider) {
      enqueueSnackbar('Please connect your wallet first', { variant: 'error' });
      return;
    }
    const id = parseInt(checkTokenId, 10);
    if (Number.isNaN(id) || id <= 0) {
      enqueueSnackbar('Enter a valid token ID', { variant: 'warning' });
      return;
    }
    setChecking(true);
    setCurrentUri('');
    try {
      const web3 = new Web3(provider);
      const contract = new web3.eth.Contract(TOKEN_URI_ABI, contractAddress);
      const uri = await contract.methods.tokenURI(id).call();
      setCurrentUri(uri);
    } catch (err) {
      enqueueSnackbar(`Failed to fetch tokenURI: ${err?.message ?? err}`, { variant: 'error' });
    } finally {
      setChecking(false);
    }
  };

  return (
    <Page title="Reveal Tokens">
      <Container maxWidth={themeStretch ? false : 'md'}>
        <HeaderBreadcrumbs
          heading="Reveal Tokens"
          links={[
            { name: 'Dashboard', href: PATH_DASHBOARD.root },
            { name: 'Reveal' },
          ]}
        />

        <Alert severity="info" sx={{ mb: 3 }}>
          Contract: <strong>{contractAddress}</strong>
          <br />
          Connected wallet: <strong>{account || 'not connected'}</strong>
          <br />
          Your wallet must be an <strong>operator</strong> on the artDrop contract to reveal tokens.
        </Alert>

        {/* ── Reveal Section ── */}
        <Card sx={{ p: 3, mb: 3 }}>
          <Typography variant="h6" gutterBottom>
            Reveal Token(s)
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            Enter the token ID(s) to reveal and the IPFS metadata URI. If you are revealing
            multiple tokens with different URIs, enter one URI per line in the same order as the
            token IDs.
          </Typography>

          <Stack spacing={2}>
            <TextField
              label="Token ID(s)"
              placeholder="e.g. 1  or  1, 2, 3"
              value={tokenIds}
              onChange={(e) => setTokenIds(e.target.value)}
              fullWidth
            />

            <TextField
              label="IPFS Metadata URI(s)"
              placeholder="ipfs://Qm..."
              value={ipfsUri}
              onChange={(e) => setIpfsUri(e.target.value)}
              multiline
              minRows={2}
              fullWidth
              helperText="One URI for all tokens, or one URI per line matching the token IDs above."
            />

            <Box>
              <Button
                variant="contained"
                size="large"
                onClick={handleReveal}
                disabled={revealing || !account}
                startIcon={revealing ? <CircularProgress size={18} color="inherit" /> : null}
              >
                {revealing ? 'Revealing…' : 'Reveal'}
              </Button>
            </Box>

            {revealTxHash && (
              <Alert severity="success">
                Transaction submitted:{' '}
                <a
                  href={`https://sepolia.etherscan.io/tx/${revealTxHash}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {revealTxHash}
                </a>
              </Alert>
            )}
          </Stack>
        </Card>

        <Divider sx={{ my: 3 }} />

        {/* ── Check current URI ── */}
        <Card sx={{ p: 3 }}>
          <Typography variant="h6" gutterBottom>
            Check Current Token URI
          </Typography>

          <Stack direction="row" spacing={2} alignItems="flex-start">
            <TextField
              label="Token ID"
              value={checkTokenId}
              onChange={(e) => setCheckTokenId(e.target.value)}
              sx={{ width: 160 }}
            />
            <Button
              variant="outlined"
              onClick={handleCheckUri}
              disabled={checking}
              startIcon={checking ? <CircularProgress size={16} color="inherit" /> : null}
              sx={{ mt: 1 }}
            >
              Check
            </Button>
          </Stack>

          {currentUri && (
            <Alert severity="info" sx={{ mt: 2 }}>
              Current URI for token #{checkTokenId}:{' '}
              <strong style={{ wordBreak: 'break-all' }}>{currentUri}</strong>
            </Alert>
          )}
        </Card>
      </Container>
    </Page>
  );
}
