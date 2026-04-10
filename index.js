/**
 * TimeFi Protocol - Core protocol helpers.
 *
 * Shared protocol metadata and initialization helpers for TimeFi packages.
 */

const PROTOCOL_VERSION = "1.0.2";

const config = {
  network: "stacks",
  version: PROTOCOL_VERSION,
  features: {
    timeLock: true,
    vaults: true,
    governance: true,
    rewards: true
  }
};

function initializeProtocol(options = {}) {
  return {
    ...config,
    ...options,
    initialized: true
  };
}

function getProtocolVersion() {
  return PROTOCOL_VERSION;
}

function getProtocolConfig() {
  return config;
}

export {
  initializeProtocol,
  getProtocolVersion,
  getProtocolConfig,
  config,
  PROTOCOL_VERSION
};

export default {
  initializeProtocol,
  getProtocolVersion,
  getProtocolConfig,
  config,
  PROTOCOL_VERSION
};
