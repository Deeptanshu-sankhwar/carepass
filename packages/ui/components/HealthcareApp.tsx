/**
 * @file HealthcareApp.tsx
 * @description Main Healthcare Privacy Application Component
 * @license GPL-3.0
 *
 * This component provides the main interface for the healthcare privacy
 * application, enabling secure document sharing between patients and providers.
 */

import React, { useState } from 'react';
import CssBaseline from '@mui/material/CssBaseline';
import { 
  ThemeProvider, 
  Container, 
  Box, 
  Typography, 
  Paper,
  AppBar,
  Toolbar,
  Button,
  Chip,
  Grid
} from '@mui/material';
import { 
  LocalHospital,
  Security,
  VerifiedUser,
  Description,
  Share,
  Visibility
} from '@mui/icons-material';
import { theme } from '../config/theme.js';
import { LocalStateProvider } from '../contexts/LocalStateProviderContext.js';
import { RuntimeConfigurationProvider, useRuntimeConfiguration } from '../config/RuntimeConfiguration.js';
import { MidnightWalletProvider, useMidnightWallet } from './MidnightWallet.js';
import * as pino from 'pino';
import { type NetworkId, setNetworkId, getZswapNetworkId } from '@midnight-ntwrk/midnight-js-network-id';
import { parseCoinPublicKeyToHex } from '@midnight-ntwrk/midnight-js-utils';
import { HealthcareReader } from './HealthcareReader.js';
import { type Logger } from 'pino';
import { createHealthcareProviders } from '@repo/healthcare-api/browser-index';
import type { HealthcareProviders } from '@repo/healthcare-api';

const HealthcareAppContent: React.FC<{ logger: Logger }> = () => {
  const walletState = useMidnightWallet();
  const [healthcareProviders, setHealthcareProviders] = useState<HealthcareProviders | null>(null);
  const [providersLoading, setProvidersLoading] = useState(false);
  const [userRole, setUserRole] = useState<'patient' | 'provider' | null>(null);

  // Initialize providers when wallet is connected
  React.useEffect(() => {
    if (walletState.walletAPI && walletState.isConnected) {
      setProvidersLoading(true);
      try {
        const midnightProviders = createHealthcareProviders(
          walletState.publicDataProvider,
          walletState.walletProvider,
          walletState.midnightProvider,
          walletState.walletAPI!,
          walletState.callback,
        ) as HealthcareProviders;
        setHealthcareProviders(midnightProviders);
      } catch {
        // Failed to initialize providers - will be handled by the loading state
      } finally {
        setProvidersLoading(false);
      }
    } else {
      setHealthcareProviders(null);
      setProvidersLoading(false);
    }
  }, [
    walletState.walletAPI,
    walletState.isConnected,
    walletState.publicDataProvider,
    walletState.walletProvider,
    walletState.midnightProvider,
    walletState.callback,
  ]);

  const handleRoleSelection = (role: 'patient' | 'provider') => {
    setUserRole(role);
  };

  return (
    <Box sx={{ minHeight: '100vh', backgroundColor: '#f8fafc' }}>
      {/* App Bar */}
      <AppBar position="static" sx={{ backgroundColor: '#1e40af', boxShadow: 'none' }}>
        <Toolbar>
          <LocalHospital sx={{ mr: 2 }} />
          <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontWeight: 'bold' }}>
            MedSecure - Healthcare Privacy Platform
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Chip
              icon={<Security />}
              label="Privacy-First"
              color="secondary"
              variant="outlined"
              sx={{ color: 'white', borderColor: 'white' }}
            />
            {walletState.widget}
          </Box>
        </Toolbar>
      </AppBar>

      {/* Main Content */}
      <Container maxWidth="xl" sx={{ py: 4 }}>
        {!walletState.isConnected ? (
          // Welcome Screen
          <Box sx={{ textAlign: 'center', py: 8 }}>
            <Paper elevation={3} sx={{ p: 6, maxWidth: 800, mx: 'auto', borderRadius: 3 }}>
              <LocalHospital sx={{ fontSize: 80, color: '#1e40af', mb: 3 }} />
              <Typography variant="h3" component="h1" gutterBottom sx={{ fontWeight: 'bold', color: '#1e293b' }}>
                Welcome to MedSecure
              </Typography>
              <Typography variant="h6" color="textSecondary" sx={{ mb: 4, lineHeight: 1.6 }}>
                The privacy-first healthcare platform built on Midnight blockchain. 
                Securely share medical documents between patients and healthcare providers 
                with zero-knowledge privacy protection.
              </Typography>

              <Grid container spacing={3} sx={{ mb: 4 }}>
                <Grid item xs={12} md={4}>
                  <Box sx={{ textAlign: 'center', p: 2 }}>
                    <Security sx={{ fontSize: 48, color: '#059669', mb: 2 }} />
                    <Typography variant="h6" gutterBottom>Zero-Knowledge Privacy</Typography>
                    <Typography variant="body2" color="textSecondary">
                      Your medical data remains private with cryptographic proofs
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={12} md={4}>
                  <Box sx={{ textAlign: 'center', p: 2 }}>
                    <Share sx={{ fontSize: 48, color: '#dc2626', mb: 2 }} />
                    <Typography variant="h6" gutterBottom>Selective Sharing</Typography>
                    <Typography variant="body2" color="textSecondary">
                      Control exactly what information you share and with whom
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={12} md={4}>
                  <Box sx={{ textAlign: 'center', p: 2 }}>
                    <VerifiedUser sx={{ fontSize: 48, color: '#7c3aed', mb: 2 }} />
                    <Typography variant="h6" gutterBottom>Verified Access</Typography>
                    <Typography variant="body2" color="textSecondary">
                      Only verified healthcare providers can access your records
                    </Typography>
                  </Box>
                </Grid>
              </Grid>

              <Typography variant="body1" sx={{ mb: 3, color: '#64748b' }}>
                Connect your Midnight Lace wallet to get started
              </Typography>
              <Box sx={{ mt: 3 }}>{walletState.widget}</Box>
            </Paper>
          </Box>
        ) : !userRole ? (
          // Role Selection Screen
          <Box sx={{ textAlign: 'center', py: 4 }}>
            <Paper elevation={3} sx={{ p: 6, maxWidth: 600, mx: 'auto', borderRadius: 3 }}>
              <Typography variant="h4" component="h2" gutterBottom sx={{ fontWeight: 'bold', color: '#1e293b' }}>
                Select Your Role
              </Typography>
              <Typography variant="body1" color="textSecondary" sx={{ mb: 4 }}>
                Choose how you'll be using the MedSecure platform
              </Typography>

              <Grid container spacing={3}>
                <Grid item xs={12} md={6}>
                  <Paper 
                    elevation={2} 
                    sx={{ 
                      p: 4, 
                      cursor: 'pointer', 
                      transition: 'all 0.3s',
                      '&:hover': { 
                        elevation: 4,
                        transform: 'translateY(-4px)',
                        backgroundColor: '#f1f5f9'
                      }
                    }}
                    onClick={() => handleRoleSelection('patient')}
                  >
                    <Box sx={{ textAlign: 'center' }}>
                      <Description sx={{ fontSize: 64, color: '#059669', mb: 2 }} />
                      <Typography variant="h5" gutterBottom sx={{ fontWeight: 'bold' }}>
                        Patient
                      </Typography>
                      <Typography variant="body2" color="textSecondary">
                        Access and manage your medical records, share documents with healthcare providers
                      </Typography>
                    </Box>
                  </Paper>
                </Grid>
                <Grid item xs={12} md={6}>
                  <Paper 
                    elevation={2} 
                    sx={{ 
                      p: 4, 
                      cursor: 'pointer', 
                      transition: 'all 0.3s',
                      '&:hover': { 
                        elevation: 4,
                        transform: 'translateY(-4px)',
                        backgroundColor: '#f1f5f9'
                      }
                    }}
                    onClick={() => handleRoleSelection('provider')}
                  >
                    <Box sx={{ textAlign: 'center' }}>
                      <LocalHospital sx={{ fontSize: 64, color: '#dc2626', mb: 2 }} />
                      <Typography variant="h5" gutterBottom sx={{ fontWeight: 'bold' }}>
                        Healthcare Provider
                      </Typography>
                      <Typography variant="body2" color="textSecondary">
                        Create medical documents, access patient records with permission
                      </Typography>
                    </Box>
                  </Paper>
                </Grid>
              </Grid>
            </Paper>
          </Box>
        ) : (
          // Main Application Interface
          <Box>
            {providersLoading ? (
              <Paper elevation={2} sx={{ p: 4, textAlign: 'center' }}>
                <Typography variant="h6" color="textSecondary">
                  Initializing Healthcare providers...
                </Typography>
              </Paper>
            ) : healthcareProviders ? (
              <HealthcareReader
                providers={healthcareProviders}
                userRole={userRole}
                walletPublicKey={
                  walletState.walletAPI?.coinPublicKey
                    ? parseCoinPublicKeyToHex(walletState.walletAPI.coinPublicKey, getZswapNetworkId())
                    : undefined
                }
                onRoleChange={() => setUserRole(null)}
              />
            ) : (
              <Paper elevation={3} sx={{ p: 4, textAlign: 'center' }}>
                <Typography variant="h6" color="error">
                  Failed to initialize providers. Please try reconnecting your wallet.
                </Typography>
              </Paper>
            )}
          </Box>
        )}
      </Container>

      {/* Footer */}
      <Box sx={{ backgroundColor: '#1e293b', color: 'white', py: 3, mt: 'auto' }}>
        <Container maxWidth="lg">
          <Grid container spacing={3} alignItems="center">
            <Grid item xs={12} md={6}>
              <Typography variant="body2">
                © 2025 MedSecure Healthcare Privacy Platform
              </Typography>
              <Typography variant="caption" color="grey.400">
                Built on Midnight blockchain for maximum privacy and security
              </Typography>
            </Grid>
            <Grid item xs={12} md={6} sx={{ textAlign: { xs: 'left', md: 'right' } }}>
              <Typography variant="body2">
                Address: {walletState.address}
              </Typography>
              {walletState.walletAPI?.coinPublicKey && (
                <Typography variant="caption" color="grey.400">
                  Key: {parseCoinPublicKeyToHex(walletState.walletAPI.coinPublicKey, getZswapNetworkId())}
                </Typography>
              )}
            </Grid>
          </Grid>
        </Container>
      </Box>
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

const HealthcareApp: React.FC = () => {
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

export default HealthcareApp;
