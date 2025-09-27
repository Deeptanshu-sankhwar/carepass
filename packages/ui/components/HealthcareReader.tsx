/**
 * @file HealthcareReader.tsx
 * @description Healthcare Document Reader and Management Interface
 * @license GPL-3.0
 *
 * This component provides the main interface for reading and managing
 * healthcare documents with privacy controls.
 */

import React, { useState, useEffect } from 'react';
import { type ContractAddress } from '@midnight-ntwrk/compact-runtime';
import {
  Box,
  Paper,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
  CardActions,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  IconButton,
  Tabs,
  Tab,
  CircularProgress,
  Alert
} from '@mui/material';
import {
  Description,
  Add,
  Share,
  Visibility,
  Security,
  LocalHospital,
  Person,
  AccessTime,
  VerifiedUser,
  Block,
  Emergency,
  Refresh
} from '@mui/icons-material';
import { type HealthcareProviders } from '@repo/healthcare-api';

// Helper function to convert hex string to Uint8Array
const hexToUint8Array = (hex: string): Uint8Array => {
  const cleanHex = hex.replace(/^0x/, '');
  const bytes = new Uint8Array(cleanHex.length / 2);
  for (let i = 0; i < cleanHex.length; i += 2) {
    bytes[i / 2] = parseInt(cleanHex.substr(i, 2), 16);
  }
  return bytes;
};

interface HealthcareReaderProps {
  contractAddress?: ContractAddress;
  providers: HealthcareProviders;
  userRole: 'patient' | 'provider';
  walletPublicKey?: string;
  onRoleChange: () => void;
}

interface MedicalDocument {
  id: bigint;
  documentHash: bigint;
  documentType: string;
  patient: { bytes: Uint8Array };
  issuer: { bytes: Uint8Array };
  timestamp: bigint;
  lastModified: bigint;
  isActive: boolean;
  emergencyAccess: boolean;
  confidentialityLevel: number;
}

interface AccessPermission {
  documentId: bigint;
  grantedTo: { bytes: Uint8Array };
  grantedBy: { bytes: Uint8Array };
  accessLevel: string;
  grantedAt: bigint;
  expirationTime: bigint;
  isActive: boolean;
  purpose: bigint;
}

interface UserProfile {
  publicKey: { bytes: Uint8Array };
  role: string;
  licenseNumber: bigint;
  institution: bigint;
  isVerified: boolean;
  registrationDate: bigint;
}

export const HealthcareReader: React.FC<HealthcareReaderProps> = ({
  contractAddress,
  providers,
  userRole,
  walletPublicKey,
  onRoleChange
}) => {
  const [healthcareApi, setHealthcareApi] = useState<any>(null);
  const [contractExists, setContractExists] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<Error | null>(null);
  const [activeTab, setActiveTab] = useState(0);
  
  // State for documents and permissions
  const [documents, setDocuments] = useState<MedicalDocument[]>([]);
  const [permissions, setPermissions] = useState<AccessPermission[]>([]);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  
  // Dialog states
  const [createDocumentOpen, setCreateDocumentOpen] = useState(false);
  const [shareDocumentOpen, setShareDocumentOpen] = useState(false);
  const [registerUserOpen, setRegisterUserOpen] = useState(false);
  const [selectedDocument, setSelectedDocument] = useState<MedicalDocument | null>(null);

  // Form states
  const [newDocument, setNewDocument] = useState({
    documentType: '',
    patient: '',
    confidentialityLevel: 5,
    emergencyAccess: false,
    content: ''
  });

  const [shareForm, setShareForm] = useState({
    grantTo: '',
    accessLevel: 'Read',
    expirationTime: '',
    purpose: ''
  });

  const [registerForm, setRegisterForm] = useState({
    role: userRole === 'patient' ? 'Patient' : 'Doctor',
    licenseNumber: '',
    institution: ''
  });

  // Document types
  const documentTypes = [
    'LabReport', 'XRay', 'Prescription', 'Diagnosis', 
    'TreatmentPlan', 'VaccinationRecord', 'AllergyInfo', 
    'EmergencyContact', 'InsuranceInfo', 'MedicalHistory'
  ];

  const accessLevels = ['Read', 'ReadWrite', 'Emergency', 'Audit'];

  const userRoles = ['Patient', 'Doctor', 'Nurse', 'Hospital', 'Specialist', 'EmergencyResponder', 'Auditor'];

  // Initialize API connection
  useEffect(() => {
    const initializeAPI = async () => {
      try {
        setIsLoading(true);
        setError(null);

        // For now, we'll simulate the API connection
        // In a real implementation, this would connect to the actual healthcare contract
        setHealthcareApi({ connected: true });
        setContractExists(true);
        console.log('Successfully connected to Healthcare API');
      } catch (err) {
        console.error('Error connecting to Healthcare API:', err);
        setError(err instanceof Error ? err : new Error('Failed to connect to API'));
        setContractExists(false);
      } finally {
        setIsLoading(false);
      }
    };

    if (providers) {
      void initializeAPI();
    }
  }, [providers]);

  // Load user data
  useEffect(() => {
    if (healthcareApi && walletPublicKey) {
      loadUserData();
    }
  }, [healthcareApi, walletPublicKey]);

  const loadUserData = async () => {
    // Simulate loading user profile and documents
    // In a real implementation, this would call the actual contract methods
    
    // Mock user profile
    setUserProfile({
      publicKey: { bytes: hexToUint8Array(walletPublicKey || '') },
      role: userRole === 'patient' ? 'Patient' : 'Doctor',
      licenseNumber: BigInt(123456),
      institution: BigInt(789012),
      isVerified: true,
      registrationDate: BigInt(Math.floor(Date.now() / 1000))
    });

    // Mock documents
    if (userRole === 'patient') {
      setDocuments([
        {
          id: BigInt(1),
          documentHash: BigInt(12345),
          documentType: 'LabReport',
          patient: { bytes: hexToUint8Array(walletPublicKey || '') },
          issuer: { bytes: new Uint8Array(32) },
          timestamp: BigInt(Math.floor(Date.now() / 1000) - 86400),
          lastModified: BigInt(Math.floor(Date.now() / 1000) - 86400),
          isActive: true,
          emergencyAccess: true,
          confidentialityLevel: 8
        },
        {
          id: BigInt(2),
          documentHash: BigInt(67890),
          documentType: 'Prescription',
          patient: { bytes: hexToUint8Array(walletPublicKey || '') },
          issuer: { bytes: new Uint8Array(32) },
          timestamp: BigInt(Math.floor(Date.now() / 1000) - 172800),
          lastModified: BigInt(Math.floor(Date.now() / 1000) - 172800),
          isActive: true,
          emergencyAccess: false,
          confidentialityLevel: 6
        }
      ]);
    }
  };

  const handleCreateDocument = async () => {
    try {
      // In a real implementation, this would call the createDocument circuit
      console.log('Creating document:', newDocument);
      
      // Mock document creation
      const mockDoc: MedicalDocument = {
        id: BigInt(documents.length + 1),
        documentHash: BigInt(Math.floor(Math.random() * 1000000)),
        documentType: newDocument.documentType,
        patient: { bytes: hexToUint8Array(newDocument.patient) },
        issuer: { bytes: hexToUint8Array(walletPublicKey || '') },
        timestamp: BigInt(Math.floor(Date.now() / 1000)),
        lastModified: BigInt(Math.floor(Date.now() / 1000)),
        isActive: true,
        emergencyAccess: newDocument.emergencyAccess,
        confidentialityLevel: newDocument.confidentialityLevel
      };

      setDocuments(prev => [...prev, mockDoc]);
      setCreateDocumentOpen(false);
      setNewDocument({
        documentType: '',
        patient: '',
        confidentialityLevel: 5,
        emergencyAccess: false,
        content: ''
      });
    } catch (err) {
      console.error('Error creating document:', err);
    }
  };

  const handleShareDocument = async () => {
    try {
      // In a real implementation, this would call the grantAccess circuit
      console.log('Sharing document:', selectedDocument?.id, 'with:', shareForm);
      
      setShareDocumentOpen(false);
      setShareForm({
        grantTo: '',
        accessLevel: 'Read',
        expirationTime: '',
        purpose: ''
      });
    } catch (err) {
      console.error('Error sharing document:', err);
    }
  };

  const handleRegisterUser = async () => {
    try {
      // In a real implementation, this would call the registerUser circuit
      console.log('Registering user:', registerForm);
      
      setRegisterUserOpen(false);
    } catch (err) {
      console.error('Error registering user:', err);
    }
  };

  const formatTimestamp = (timestamp: bigint) => {
    return new Date(Number(timestamp) * 1000).toLocaleDateString();
  };

  const getConfidentialityColor = (level: number) => {
    if (level >= 8) return 'error';
    if (level >= 6) return 'warning';
    return 'success';
  };

  // Loading state
  if (isLoading && !healthcareApi) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', py: 8 }}>
        <CircularProgress size={40} />
        <Typography variant="h6" sx={{ ml: 2 }}>Connecting to healthcare contract...</Typography>
      </Box>
    );
  }

  // Error state
  if (error) {
    return (
      <Alert severity="error" sx={{ mb: 2 }}>
        <Typography variant="h6">Error loading healthcare data</Typography>
        <Typography variant="body2">{error.message}</Typography>
        <Button onClick={() => window.location.reload()} sx={{ mt: 1 }}>
          Retry
        </Button>
      </Alert>
    );
  }

  return (
    <Box>
      {/* Header */}
      <Paper elevation={2} sx={{ p: 3, mb: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Box>
            <Typography variant="h4" gutterBottom>
              {userRole === 'patient' ? 'My Medical Records' : 'Healthcare Dashboard'}
            </Typography>
            <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
              <Chip 
                icon={userRole === 'patient' ? <Person /> : <LocalHospital />}
                label={userRole === 'patient' ? 'Patient' : 'Healthcare Provider'}
                color="primary"
              />
              {userProfile?.isVerified && (
                <Chip 
                  icon={<VerifiedUser />}
                  label="Verified"
                  color="success"
                  size="small"
                />
              )}
            </Box>
          </Box>
          <Box sx={{ display: 'flex', gap: 2 }}>
            <Button
              variant="outlined"
              onClick={onRoleChange}
              startIcon={<Refresh />}
            >
              Switch Role
            </Button>
            {!userProfile && (
              <Button
                variant="contained"
                onClick={() => setRegisterUserOpen(true)}
                startIcon={<Add />}
              >
                Register
              </Button>
            )}
          </Box>
        </Box>
      </Paper>

      {/* Main Content */}
      <Paper elevation={2} sx={{ p: 3 }}>
        <Tabs value={activeTab} onChange={(_, newValue) => setActiveTab(newValue)} sx={{ mb: 3 }}>
          <Tab label="Documents" icon={<Description />} />
          <Tab label="Permissions" icon={<Share />} />
          <Tab label="Access Log" icon={<Visibility />} />
        </Tabs>

        {/* Documents Tab */}
        {activeTab === 0 && (
          <Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
              <Typography variant="h6">Medical Documents</Typography>
              {userRole === 'provider' && (
                <Button
                  variant="contained"
                  startIcon={<Add />}
                  onClick={() => setCreateDocumentOpen(true)}
                >
                  Create Document
                </Button>
              )}
            </Box>

            <Grid container spacing={3}>
              {documents.map((doc) => (
                <Grid item xs={12} md={6} lg={4} key={doc.id.toString()}>
                  <Card elevation={2}>
                    <CardContent>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                        <Typography variant="h6" component="div">
                          {doc.documentType}
                        </Typography>
                        <Chip
                          label={`Level ${doc.confidentialityLevel}`}
                          color={getConfidentialityColor(doc.confidentialityLevel)}
                          size="small"
                        />
                      </Box>
                      
                      <Typography variant="body2" color="textSecondary" gutterBottom>
                        Created: {formatTimestamp(doc.timestamp)}
                      </Typography>
                      
                      <Box sx={{ display: 'flex', gap: 1, mt: 2 }}>
                        {doc.emergencyAccess && (
                          <Chip 
                            icon={<Emergency />} 
                            label="Emergency Access" 
                            size="small" 
                            color="warning"
                          />
                        )}
                        <Chip 
                          icon={<Security />} 
                          label="Encrypted" 
                          size="small" 
                          color="success"
                        />
                      </Box>
                    </CardContent>
                    
                    <CardActions>
                      <Button size="small" startIcon={<Visibility />}>
                        View
                      </Button>
                      {userRole === 'patient' && (
                        <Button 
                          size="small" 
                          startIcon={<Share />}
                          onClick={() => {
                            setSelectedDocument(doc);
                            setShareDocumentOpen(true);
                          }}
                        >
                          Share
                        </Button>
                      )}
                    </CardActions>
                  </Card>
                </Grid>
              ))}
            </Grid>

            {documents.length === 0 && (
              <Box sx={{ textAlign: 'center', py: 8 }}>
                <Description sx={{ fontSize: 64, color: 'grey.400', mb: 2 }} />
                <Typography variant="h6" color="textSecondary">
                  No documents found
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  {userRole === 'patient' 
                    ? 'Your healthcare providers will create documents for you'
                    : 'Create your first medical document to get started'
                  }
                </Typography>
              </Box>
            )}
          </Box>
        )}

        {/* Permissions Tab */}
        {activeTab === 1 && (
          <Box>
            <Typography variant="h6" gutterBottom>Access Permissions</Typography>
            <Typography variant="body2" color="textSecondary">
              Manage who can access your medical documents
            </Typography>
            {/* Permissions content would go here */}
          </Box>
        )}

        {/* Access Log Tab */}
        {activeTab === 2 && (
          <Box>
            <Typography variant="h6" gutterBottom>Access Audit Log</Typography>
            <Typography variant="body2" color="textSecondary">
              View who has accessed your documents and when
            </Typography>
            {/* Audit log content would go here */}
          </Box>
        )}
      </Paper>

      {/* Create Document Dialog */}
      <Dialog open={createDocumentOpen} onClose={() => setCreateDocumentOpen(false)} maxWidth="md" fullWidth>
        <DialogTitle>Create Medical Document</DialogTitle>
        <DialogContent>
          <Grid container spacing={3} sx={{ mt: 1 }}>
            <Grid item xs={12} md={6}>
              <FormControl fullWidth>
                <InputLabel>Document Type</InputLabel>
                <Select
                  value={newDocument.documentType}
                  onChange={(e) => setNewDocument(prev => ({ ...prev, documentType: e.target.value }))}
                >
                  {documentTypes.map((type) => (
                    <MenuItem key={type} value={type}>{type}</MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Patient Address"
                value={newDocument.patient}
                onChange={(e) => setNewDocument(prev => ({ ...prev, patient: e.target.value }))}
                placeholder="Enter patient's wallet address"
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                type="number"
                label="Confidentiality Level (1-10)"
                value={newDocument.confidentialityLevel}
                onChange={(e) => setNewDocument(prev => ({ ...prev, confidentialityLevel: parseInt(e.target.value) }))}
                inputProps={{ min: 1, max: 10 }}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                multiline
                rows={4}
                label="Document Content"
                value={newDocument.content}
                onChange={(e) => setNewDocument(prev => ({ ...prev, content: e.target.value }))}
                placeholder="Enter the medical document content (will be encrypted)"
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setCreateDocumentOpen(false)}>Cancel</Button>
          <Button onClick={handleCreateDocument} variant="contained">Create Document</Button>
        </DialogActions>
      </Dialog>

      {/* Share Document Dialog */}
      <Dialog open={shareDocumentOpen} onClose={() => setShareDocumentOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Share Document Access</DialogTitle>
        <DialogContent>
          <Grid container spacing={3} sx={{ mt: 1 }}>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Healthcare Provider Address"
                value={shareForm.grantTo}
                onChange={(e) => setShareForm(prev => ({ ...prev, grantTo: e.target.value }))}
                placeholder="Enter provider's wallet address"
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <FormControl fullWidth>
                <InputLabel>Access Level</InputLabel>
                <Select
                  value={shareForm.accessLevel}
                  onChange={(e) => setShareForm(prev => ({ ...prev, accessLevel: e.target.value }))}
                >
                  {accessLevels.map((level) => (
                    <MenuItem key={level} value={level}>{level}</MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                type="datetime-local"
                label="Expiration Time"
                value={shareForm.expirationTime}
                onChange={(e) => setShareForm(prev => ({ ...prev, expirationTime: e.target.value }))}
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Purpose"
                value={shareForm.purpose}
                onChange={(e) => setShareForm(prev => ({ ...prev, purpose: e.target.value }))}
                placeholder="Reason for sharing (e.g., consultation, treatment)"
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setShareDocumentOpen(false)}>Cancel</Button>
          <Button onClick={handleShareDocument} variant="contained">Grant Access</Button>
        </DialogActions>
      </Dialog>

      {/* Register User Dialog */}
      <Dialog open={registerUserOpen} onClose={() => setRegisterUserOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Register User Profile</DialogTitle>
        <DialogContent>
          <Grid container spacing={3} sx={{ mt: 1 }}>
            <Grid item xs={12}>
              <FormControl fullWidth>
                <InputLabel>Role</InputLabel>
                <Select
                  value={registerForm.role}
                  onChange={(e) => setRegisterForm(prev => ({ ...prev, role: e.target.value }))}
                >
                  {userRoles.map((role) => (
                    <MenuItem key={role} value={role}>{role}</MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="License Number"
                value={registerForm.licenseNumber}
                onChange={(e) => setRegisterForm(prev => ({ ...prev, licenseNumber: e.target.value }))}
                placeholder="Professional license number"
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Institution"
                value={registerForm.institution}
                onChange={(e) => setRegisterForm(prev => ({ ...prev, institution: e.target.value }))}
                placeholder="Hospital or healthcare institution"
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setRegisterUserOpen(false)}>Cancel</Button>
          <Button onClick={handleRegisterUser} variant="contained">Register</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default HealthcareReader;
