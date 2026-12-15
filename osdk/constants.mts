export const REPO_FULL_NAME = "network-awai/app-playwright" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.network-awai-app-playwright-v1" as const;
export const ONTOLOGY_NAMESPACE = "network.awai.playwrightopaiueos" as const;
export const ONTOLOGY_API_NAME = "networkAwaiAppPlaywright" as const;
export const ONTOLOGY_DISPLAY_NAME = "Playwright Operation Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for browser-automation operation pipelines, WASM artifacts, and XRPC proxy services within the Playwright-Op AIUEOS dapp." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/playwright-op-aiueos-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "AutomationOperation": "entityId",
  "WasmArtifact": "entityId",
  "XrpcEndpoint": "entityId",
  "DaemonService": "entityId",
  "AppViewModule": "entityId",
  "MigrationRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-xrpc-endpoint": {
    "objectType": "XrpcEndpoint",
    "primaryKey": "entityId"
  },
  "promote-wasm-artifact": {
    "objectType": "WasmArtifact",
    "primaryKey": "entityId"
  },
  "restart-daemon-service": {
    "objectType": "DaemonService",
    "primaryKey": "entityId"
  },
  "apply-migration": {
    "objectType": "MigrationRecord",
    "primaryKey": "entityId"
  },
  "run-automation-operation": {
    "objectType": "AutomationOperation",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
