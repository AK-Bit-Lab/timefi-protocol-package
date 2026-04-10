export interface ProtocolFeatures {
  timeLock: boolean;
  vaults: boolean;
  governance: boolean;
  rewards: boolean;
}

export interface ProtocolConfig {
  network: string;
  version: string;
  features: ProtocolFeatures;
  initialized?: boolean;
  [key: string]: unknown;
}

export declare const PROTOCOL_VERSION: string;
export declare const config: ProtocolConfig;
export declare function initializeProtocol(options?: Partial<ProtocolConfig>): ProtocolConfig;
export declare function getProtocolVersion(): string;
export declare function getProtocolConfig(): ProtocolConfig;

declare const defaultExport: {
  initializeProtocol: typeof initializeProtocol;
  getProtocolVersion: typeof getProtocolVersion;
  getProtocolConfig: typeof getProtocolConfig;
  config: ProtocolConfig;
  PROTOCOL_VERSION: string;
};

export default defaultExport;
