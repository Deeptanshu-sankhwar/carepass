# MedSecure - Healthcare Privacy Platform

> **Privacy-First Healthcare Document Sharing on Midnight Blockchain**  
> Built with zero-knowledge proofs for maximum patient privacy and data security

## 🏥 Project Overview

**MedSecure** is a revolutionary healthcare privacy platform built on the Midnight blockchain that enables secure, private sharing of medical documents between patients and healthcare providers. Using zero-knowledge proofs and selective disclosure, patients maintain complete control over their medical data while enabling necessary healthcare collaboration.

### 🔐 Key Features

- **🛡️ Zero-Knowledge Privacy**: Medical data remains encrypted and private using ZK proofs
- **👤 Patient-Controlled Access**: Patients decide who can access their records and for how long
- **🏥 Healthcare Provider Verification**: Only verified medical professionals can access patient data
- **📋 Comprehensive Document Types**: Support for lab reports, prescriptions, diagnoses, and more
- **🚨 Emergency Access**: Secure emergency access protocols for critical situations
- **📊 Audit Trail**: Complete privacy-preserving audit log of all document access
- **⏰ Time-Limited Permissions**: Granular control over access duration and scope

### 🎯 Use Cases

- **Patient Records Management**: Secure storage and sharing of personal medical history
- **Doctor-Patient Consultations**: Private document sharing for medical consultations
- **Hospital Transfers**: Secure transfer of patient records between healthcare facilities
- **Specialist Referrals**: Controlled sharing of relevant medical data with specialists
- **Emergency Care**: Rapid access to critical medical information during emergencies
- **Research Collaboration**: Anonymous data sharing for medical research (with consent)

## 🏗️ Architecture

```
┌─────────────────────┐    ┌─────────────────────┐
│   Patient Portal    │    │  Provider Portal    │
│   (React + MUI)     │    │  (React + MUI)      │
└─────────────────────┘    └─────────────────────┘
           │                          │
           └──────────────────────────┘
                        │
             ┌─────────────────────┐    ┌─────────────────────┐
             │   Healthcare API    │◄──►│ Healthcare Contract │
             │ (Browser/Node.js)   │    │ (Compact Language)  │
             └─────────────────────┘    └─────────────────────┘
                       │                          │
                       ▼                          ▼
          ┌────────────────────────────────────────────────────┐
          │            Midnight Network                        │
          │  (Privacy-first blockchain with ZK proofs)        │
          └────────────────────────────────────────────────────┘
```

## 🚀 Quick Start

### Prerequisites

- Node.js v18+
- Yarn package manager
- Midnight Lace wallet
- Compact compiler (`compactc`)

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd midnight-healthcare

# Install dependencies
yarn install

# Compile the healthcare contract
yarn compact

# Build the application
yarn build

# Start the web application
yarn start
```

### Development Commands

```bash
# Compile healthcare contract
yarn compact

# Build all packages
yarn build

# Start development server
yarn start

# Run tests
yarn test-contract
yarn test-api

# Healthcare CLI (testnet)
yarn healthcare-cli-remote
```

## 📁 Project Structure

```
├── apps/
│   └── web/                    # React web application
├── packages/
│   ├── contracts/
│   │   └── healthcare/         # Healthcare smart contract (Compact)
│   ├── api/
│   │   └── healthcare/         # Universal API (Browser/Node.js)
│   ├── ui/                     # React UI components
│   ├── cli/
│   │   └── healthcare/         # Command-line interface
│   └── compact/                # Compact compiler utilities
└── docs/                       # Documentation
```

## 🔧 Smart Contract Features

### Core Data Structures

```compact
// Medical document with privacy controls
export struct MedicalDocument {
  documentHash: Field,              // Encrypted document hash
  documentType: DocumentType,       // Lab report, prescription, etc.
  patient: ZswapCoinPublicKey,     // Patient's public key
  issuer: ZswapCoinPublicKey,      // Healthcare provider
  confidentialityLevel: Uint<8>,   // Privacy level (1-10)
  emergencyAccess: Boolean         // Allow emergency access
}

// Access permission with time limits
export struct AccessPermission {
  documentId: Uint<64>,            // Document ID
  grantedTo: ZswapCoinPublicKey,   // Healthcare provider
  accessLevel: AccessLevel,        // Read, Write, Emergency
  expirationTime: Uint<64>,       // When access expires
  purpose: Field                  // Reason for access
}
```

### Key Operations

- `registerUser()` - Register as patient or healthcare provider
- `createDocument()` - Create encrypted medical document
- `grantAccess()` - Share document with healthcare provider
- `revokeAccess()` - Remove access permissions
- `accessDocument()` - Access document with permission check
- `emergencyAccessDocument()` - Emergency access for critical care

## 🎨 User Interface

### Patient Portal
- **My Documents**: View and manage personal medical records
- **Share Access**: Grant permissions to healthcare providers
- **Access Log**: Monitor who accessed your documents
- **Privacy Settings**: Control confidentiality levels and emergency access

### Healthcare Provider Portal
- **Patient Records**: Access shared medical documents
- **Create Documents**: Add new medical records for patients
- **Consultation Notes**: Document patient interactions
- **Verification Status**: Display professional verification

## 🔒 Privacy & Security

### Zero-Knowledge Proofs
- Document authenticity verification without revealing content
- Access permission validation without exposing patient identity
- Audit trail generation with privacy preservation

### Selective Disclosure
- Patients control exactly what information is shared
- Time-limited access permissions
- Purpose-specific data sharing
- Granular confidentiality levels

### Emergency Access
- Secure protocols for critical care situations
- Emergency responder verification
- Audit logging for emergency access
- Patient-controlled emergency settings

## 🧪 Testing

### Contract Testing
```bash
# Run healthcare contract tests
yarn test-contract

# Test with coverage
yarn test-contract --coverage
```

### API Testing
```bash
# Test API layer
yarn test-api

# Test against testnet
yarn test-against-testnet
```

## 🌐 Deployment

### Local Development
```bash
yarn start  # http://localhost:8080
```

### Testnet Deployment
```bash
yarn healthcare-cli-remote
```

## 📚 Documentation

- **[Smart Contract Guide](packages/contracts/healthcare/README.md)** - Compact contract documentation
- **[API Reference](packages/api/healthcare/README.md)** - Healthcare API documentation
- **[CLI Guide](packages/cli/healthcare/README.md)** - Command-line interface
- **[UI Components](packages/ui/README.md)** - React component library

## 🤝 Contributing

We welcome contributions to improve healthcare privacy on blockchain:

### How to Contribute
- **Report Issues** - Help identify bugs or privacy concerns
- **Suggest Features** - Ideas for better healthcare workflows
- **Improve Security** - Enhance privacy and security measures
- **Add Documentation** - Help others understand the platform
- **Test Healthcare Scenarios** - Validate real-world use cases

### Development Process
1. Fork the repository
2. Create a feature branch
3. Implement changes with tests
4. Ensure privacy compliance
5. Submit a pull request

## 📄 License

This project is licensed under the **GNU General Public License v3.0** - see the [LICENSE](LICENSE) file for details.

### Healthcare Privacy Compliance
- Designed with HIPAA compliance considerations
- GDPR-compatible privacy controls
- Audit trails for regulatory compliance
- Patient consent management

## 🏥 Healthcare Use Cases

### Primary Care
- Patient history management
- Prescription tracking
- Lab result sharing
- Referral coordination

### Specialist Care
- Consultation notes
- Treatment plans
- Diagnostic reports
- Follow-up care

### Emergency Medicine
- Critical medical information
- Allergy and medication alerts
- Emergency contact access
- Rapid care coordination

### Research & Analytics
- Anonymous data aggregation
- Clinical trial participation
- Population health studies
- Medical research collaboration

---

**Built with ❤️ for healthcare privacy on Midnight blockchain**

_Empowering patients with complete control over their medical data while enabling secure healthcare collaboration._

---

<div align="center">

[🌐 Midnight Network](https://midnight.network) • [📚 Documentation](https://docs.midnight.network) • [💬 Community](https://discord.gg/midnight)

**🔒 Your Health Data. Your Privacy. Your Control.**

</div>