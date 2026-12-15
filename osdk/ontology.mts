import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for network-awai/app-playwright under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objAutomationOperation = defineObject({
  apiName: "AutomationOperation",
  displayName: "Automation Operation",
  pluralDisplayName: "Automation Operations",
  description: "A discrete browser-automation operation defined in the aiueos/playwright-op.edn spec and compiled to WASM.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operationName: str(),
    selector: str(),
    timeoutMs: int(),
    isIdempotent: bool(),
    lastExecutedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWasmArtifact = defineObject({
  apiName: "WasmArtifact",
  displayName: "WASM Artifact",
  pluralDisplayName: "WASM Artifacts",
  description: "A compiled WebAssembly binary produced from ClojureScript source, with provenance and publication metadata.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    artifactPath: str(),
    sourceHash: str(),
    buildTimestamp: ts(),
    isPublished: bool(),
    sizeBytes: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objXrpcEndpoint = defineObject({
  apiName: "XrpcEndpoint",
  displayName: "XRPC Endpoint",
  pluralDisplayName: "XRPC Endpoints",
  description: "An AT Protocol XRPC endpoint registered for proxying or direct invocation by the dapp.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    namespace: str(),
    method: str(),
    endpointPath: str(),
    isProxyEnabled: bool(),
    registeredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDaemonService = defineObject({
  apiName: "DaemonService",
  displayName: "Daemon Service",
  pluralDisplayName: "Daemon Services",
  description: "A long-running Node.js daemon process that orchestrates operations, value references, and XRPC calls.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    servicePort: int(),
    maxConcurrency: int(),
    isHealthy: bool(),
    startedAt: ts(),
    avgLatencyMs: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAppViewModule = defineObject({
  apiName: "AppViewModule",
  displayName: "App View Module",
  pluralDisplayName: "App View Modules",
  description: "A front-end application module (ClojureScript or TypeScript) rendered in the browser via shadow-cljs or Vite.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    moduleName: str(),
    buildTool: str(),
    entryPoint: str(),
    isTestCovered: bool(),
    lastBuiltAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMigrationRecord = defineObject({
  apiName: "MigrationRecord",
  displayName: "Migration Record",
  pluralDisplayName: "Migration Records",
  description: "A record tracking schema or data migration steps defined in migration.edn.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    migrationName: str(),
    fromVersion: str(),
    toVersion: str(),
    isCompleted: bool(),
    appliedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkProducesWasmArtifact = defineLink({
  apiName: "producesWasmArtifact",
  one: {
    object: objAutomationOperation,
    metadata: {
      apiName: "producingOperations",
      displayName: "producingOperations",
      pluralDisplayName: "producingOperations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWasmArtifact,
    metadata: {
      apiName: "producedArtifacts",
      displayName: "producedArtifacts",
      pluralDisplayName: "producedArtifacts",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRoutesToEndpoint = defineLink({
  apiName: "routesToEndpoint",
  one: {
    object: objDaemonService,
    metadata: {
      apiName: "routingServices",
      displayName: "routingServices",
      pluralDisplayName: "routingServices",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objXrpcEndpoint,
    metadata: {
      apiName: "routedEndpoints",
      displayName: "routedEndpoints",
      pluralDisplayName: "routedEndpoints",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHostsModule = defineLink({
  apiName: "hostsModule",
  one: {
    object: objDaemonService,
    metadata: {
      apiName: "hostingServices",
      displayName: "hostingServices",
      pluralDisplayName: "hostingServices",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAppViewModule,
    metadata: {
      apiName: "hostedModules",
      displayName: "hostedModules",
      pluralDisplayName: "hostedModules",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMigratesOperation = defineLink({
  apiName: "migratesOperation",
  one: {
    object: objMigrationRecord,
    metadata: {
      apiName: "migratingRecords",
      displayName: "migratingRecords",
      pluralDisplayName: "migratingRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAutomationOperation,
    metadata: {
      apiName: "migratedOperations",
      displayName: "migratedOperations",
      pluralDisplayName: "migratedOperations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCompilesToArtifact = defineLink({
  apiName: "compilesToArtifact",
  one: {
    object: objAppViewModule,
    metadata: {
      apiName: "compilingModules",
      displayName: "compilingModules",
      pluralDisplayName: "compilingModules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWasmArtifact,
    metadata: {
      apiName: "compiledArtifacts",
      displayName: "compiledArtifacts",
      pluralDisplayName: "compiledArtifacts",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterXrpcEndpoint = defineCreateObjectAction({
  objectType: objXrpcEndpoint,
  apiName: "register-xrpc-endpoint",
  displayName: "Register XRPC Endpoint",
  description: "Register a new AT Protocol XRPC endpoint for proxying or direct invocation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    namespace: reqStr(),
    method: reqStr(),
    endpointPath: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPromoteWasmArtifact = defineCreateObjectAction({
  objectType: objWasmArtifact,
  apiName: "promote-wasm-artifact",
  displayName: "Promote WASM Artifact",
  description: "Mark a compiled WASM artifact as published and available for consumption.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    artifactPath: reqStr(),
    sourceHash: reqStr(),
    buildTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRestartDaemonService = defineCreateObjectAction({
  objectType: objDaemonService,
  apiName: "restart-daemon-service",
  displayName: "Restart Daemon Service",
  description: "Trigger a restart of the daemon process and reset health status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    servicePort: reqInt(),
    maxConcurrency: reqInt(),
    isHealthy: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApplyMigration = defineCreateObjectAction({
  objectType: objMigrationRecord,
  apiName: "apply-migration",
  displayName: "Apply Migration",
  description: "Mark a migration record as completed and apply schema changes.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    migrationName: reqStr(),
    fromVersion: reqStr(),
    toVersion: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunAutomationOperation = defineCreateObjectAction({
  objectType: objAutomationOperation,
  apiName: "run-automation-operation",
  displayName: "Run Automation Operation",
  description: "Execute a browser automation operation and record the execution timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operationName: reqStr(),
    selector: reqStr(),
    timeoutMs: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
