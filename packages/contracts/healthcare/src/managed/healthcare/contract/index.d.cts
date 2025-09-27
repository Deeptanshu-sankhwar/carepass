import type * as __compactRuntime from '@midnight-ntwrk/compact-runtime';

export type HealthDocument = { documentHash: bigint;
                               patient: { bytes: Uint8Array };
                               issuer: { bytes: Uint8Array };
                               timestamp: bigint;
                               isActive: boolean
                             };

export type Witnesses<T> = {
  getCurrentTimestamp(context: __compactRuntime.WitnessContext<Ledger, T>): [T, bigint];
}

export type ImpureCircuits<T> = {
  createDocument(context: __compactRuntime.CircuitContext<T>,
                 documentHash_0: bigint,
                 patient_0: { bytes: Uint8Array }): __compactRuntime.CircuitResults<T, []>;
  getDocument(context: __compactRuntime.CircuitContext<T>, documentId_0: bigint): __compactRuntime.CircuitResults<T, HealthDocument>;
  getDocumentCount(context: __compactRuntime.CircuitContext<T>): __compactRuntime.CircuitResults<T, bigint>;
}

export type PureCircuits = {
}

export type Circuits<T> = {
  createDocument(context: __compactRuntime.CircuitContext<T>,
                 documentHash_0: bigint,
                 patient_0: { bytes: Uint8Array }): __compactRuntime.CircuitResults<T, []>;
  getDocument(context: __compactRuntime.CircuitContext<T>, documentId_0: bigint): __compactRuntime.CircuitResults<T, HealthDocument>;
  getDocumentCount(context: __compactRuntime.CircuitContext<T>): __compactRuntime.CircuitResults<T, bigint>;
}

export type Ledger = {
  documents: {
    isEmpty(): boolean;
    size(): bigint;
    member(key_0: bigint): boolean;
    lookup(key_0: bigint): HealthDocument;
    [Symbol.iterator](): Iterator<[bigint, HealthDocument]>
  };
  readonly documentCounter: bigint;
}

export type ContractReferenceLocations = any;

export declare const contractReferenceLocations : ContractReferenceLocations;

export declare class Contract<T, W extends Witnesses<T> = Witnesses<T>> {
  witnesses: W;
  circuits: Circuits<T>;
  impureCircuits: ImpureCircuits<T>;
  constructor(witnesses: W);
  initialState(context: __compactRuntime.ConstructorContext<T>): __compactRuntime.ConstructorResult<T>;
}

export declare function ledger(state: __compactRuntime.StateValue): Ledger;
export declare const pureCircuits: PureCircuits;
