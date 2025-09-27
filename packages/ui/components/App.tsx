/**
 * @file App.tsx
 * @description Main Healthcare Privacy Application
 * @license GPL-3.0
 *
 * This is the main entry point for the healthcare privacy application
 * built on the Midnight blockchain.
 */

/**
 * @file App.tsx
 * @description Main Healthcare Privacy Application
 * @license GPL-3.0
 */

import React, { useState } from 'react';
import CssBaseline from '@mui/material/CssBaseline';
import { ThemeProvider, Container, Box, Typography, Paper } from '@mui/material';
import { theme } from '../config/theme.js';
import { LocalStateProvider } from '../contexts/LocalStateProviderContext.js';
import { RuntimeConfigurationProvider, useRuntimeConfiguration } from '../config/RuntimeConfiguration.js';
import { MidnightWalletProvider, useMidnightWallet } from './MidnightWallet.js';
import * as pino from 'pino';
import { type NetworkId, setNetworkId, getZswapNetworkId } from '@midnight-ntwrk/midnight-js-network-id';
import { parseCoinPublicKeyToHex } from '@midnight-ntwrk/midnight-js-utils';
import { type Logger } from 'pino';

const HealthcareAppContent: React.FC<{ logger: Logger }> = () => {
  const walletState = useMidnightWallet();

  return (
    <Box sx={{ minHeight: '100vh', backgroundColor: '#f8fafc' }}>
      {/* Wallet Widget - positioned at top right */}
      <Box sx={{ position: 'fixed', top: 16, right: 16, zIndex: 1000 }}>{walletState.widget}</Box>

      {/* Header */}
      <Box sx={{ backgroundColor: 'white', borderBottom: '1px solid #e0e0e0', py: 3 }}>
        <Container maxWidth={false} sx={{ maxWidth: '95%' }}>
          <Typography variant="h3" component="h1" align="center" sx={{ color: '#333', fontWeight: 'bold' }}>
            🏥 MedSecure Healthcare Privacy Platform
          </Typography>
          <Typography variant="h6" component="p" align="center" sx={{ color: '#666', mt: 1 }}>
            Privacy-first healthcare document sharing on Midnight blockchain
          </Typography>
        </Container>
      </Box>

      {/* Main Content */}
      <Container maxWidth={false} sx={{ maxWidth: '100%', py: 4, px: 2 }}>
        {walletState.isConnected ? (
          <Paper elevation={3} sx={{ p: 4, textAlign: 'center' }}>
            <Typography variant="h4" gutterBottom sx={{ color: '#333' }}>
              🎉 Wallet Connected Successfully!
            </Typography>
            <Typography variant="body1" color="textSecondary" sx={{ mb: 3 }}>
              Welcome to the MedSecure Healthcare Privacy Platform. Your wallet is connected and ready to use.
            </Typography>
            <Typography variant="body2" color="textSecondary">
              Address: {walletState.address}
            </Typography>
            {walletState.walletAPI?.coinPublicKey && (
              <Typography variant="body2" color="textSecondary">
                Key: {parseCoinPublicKeyToHex(walletState.walletAPI.coinPublicKey, getZswapNetworkId())}
              </Typography>
            )}
          </Paper>
        ) : (
          <Paper elevation={3} sx={{ p: 4, textAlign: 'center', maxWidth: 800, mx: 'auto' }}>
            <Typography variant="h4" gutterBottom sx={{ color: '#333' }}>
              🏥 Welcome to MedSecure
            </Typography>
            <Typography variant="body1" color="textSecondary" sx={{ mb: 3, fontSize: '1.1rem' }}>
              Connect your Midnight Lace wallet to start using the privacy-first healthcare platform.
              Securely share medical documents with zero-knowledge privacy protection.
            </Typography>
            <Box sx={{ mt: 3 }}>{walletState.widget}</Box>
          </Paper>
        )}
      </Container>
    </Box>
  );
};

const AppWithConfig: React.FC = () => {
  const config = useRuntimeConfiguration();
  const logger = pino.pino({
    level: config.LOGGING_LEVEL || 'info',
    timestamp: pino.stdTimeFunctions.isoTime,
  });
  setNetworkId(config.NETWORK_ID as NetworkId);

  return (
    <LocalStateProvider logger={logger}>
      <MidnightWalletProvider logger={logger}>
        <HealthcareAppContent logger={logger} />
      </MidnightWalletProvider>
    </LocalStateProvider>
  );
};

const App: React.FC = () => {
  return (
    <>
      <CssBaseline />
      <RuntimeConfigurationProvider>
        <ThemeProvider theme={theme}>
          <AppWithConfig />
        </ThemeProvider>
      </RuntimeConfigurationProvider>
    </>
  );
};

export default App;