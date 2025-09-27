/**
 * @file index.ts
 * @description Healthcare Privacy Contract Exports
 * @license GPL-3.0
 *
 * This file exports the compiled healthcare privacy contract for secure
 * medical document sharing on the Midnight blockchain.
 */

import ContractModule from "./managed/healthcare/contract/index.cjs";
import type {
  HealthDocument
} from "./managed/healthcare/contract/index.cjs";

export const pureCircuits = ContractModule.pureCircuits;
export * as Healthcare from "./managed/healthcare/contract/index.cjs";

export * from "./witnesses.js";
export type { HealthcarePrivateState } from "./witnesses.js";
export { witnesses } from "./witnesses.js";
export { createHealthcarePrivateState } from "./witnesses.js";

// Re-export the types explicitly
export type { 
  HealthDocument
};