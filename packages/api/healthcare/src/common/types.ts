/**
 * @file types.ts
 * @author Ricardo Rius
 * @license GPL-3.0
 *
 * Copyright (C) 2025 Ricardo Rius
 *
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the GNU General Public License as published by
 * the Free Software Foundation, either version 3 of the License, or
 * (at your option) any later version.
 *
 * This program is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
 * GNU General Public License for more details.
 *
 * You should have received a copy of the GNU General Public License
 * along with this program. If not, see <https://www.gnu.org/licenses/>.
 *
 * DISCLAIMER: This software is provided "as is" without any warranty.
 * Use at your own risk. The author assumes no responsibility for any
 * damages or losses arising from the use of this software.
 */

import { Healthcare, type HealthcarePrivateState, type DocumentType, type AccessLevel } from '@midnight-ntwrk/healthcare-contract';
import type { ImpureCircuitId, MidnightProviders } from '@midnight-ntwrk/midnight-js-types';
import type { DeployedContract, FoundContract } from '@midnight-ntwrk/midnight-js-contracts';

export type HealthcareContract = Healthcare.Contract<HealthcarePrivateState>;

export type ImpureHealthcareCircuits = ImpureCircuitId<Healthcare.Contract<HealthcarePrivateState>>;

export const HealthcarePrivateStateId = 'healthcarePrivateState';

export type HealthcareProviders = MidnightProviders<
  ImpureHealthcareCircuits,
  typeof HealthcarePrivateStateId,
  HealthcarePrivateState
>;

export type DeployedHealthcareContract = DeployedContract<HealthcareContract> | FoundContract<HealthcareContract>;

// Re-export types from the contract
export type { MedicalDocument, AccessPermission, AuditLogEntry, UserProfile, DocumentType, AccessLevel, UserRole } from '@midnight-ntwrk/healthcare-contract';

// Helper types for API methods
export interface MedicalDocumentData {
  id: bigint;
  documentHash: bigint;
  documentType: DocumentType;
  patient: { bytes: Uint8Array };
  issuer: { bytes: Uint8Array };
  timestamp: bigint;
  lastModified: bigint;
  isActive: boolean;
  emergencyAccess: boolean;
  confidentialityLevel: number;
}

export interface AccessPermissionData {
  documentId: bigint;
  grantedTo: { bytes: Uint8Array };
  grantedBy: { bytes: Uint8Array };
  accessLevel: AccessLevel;
  grantedAt: bigint;
  expirationTime: bigint;
  isActive: boolean;
  purpose: bigint;
}

export interface CreateDocumentParams {
  documentType: DocumentType;
  patient: { bytes: Uint8Array };
  documentHash: bigint;
  confidentialityLevel: number;
  emergencyAccess: boolean;
}

export interface GrantAccessParams {
  documentId: bigint;
  grantTo: { bytes: Uint8Array };
  accessLevel: AccessLevel;
  expirationTime: bigint;
  purpose: bigint;
}

export interface RevokeAccessParams {
  documentId: bigint;
  revokeFrom: { bytes: Uint8Array };
}

export interface RegisterUserParams {
  role: UserRole;
  licenseNumber: bigint;
  institution: bigint;
}

export interface VerifyUserParams {
  userKey: { bytes: Uint8Array };
}

export interface AccessDocumentParams {
  documentId: bigint;
}

export interface HasAccessParams {
  documentId: bigint;
  userKey: { bytes: Uint8Array };
}
