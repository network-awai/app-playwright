<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# network-awai/app-playwright — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.network-awai-app-playwright-v1`
- **Display Name**: Playwright Automation Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `networkAwaiPlaywrightAutomationToRepositoryAnchor` -> `gov.RepositoryAnchor`, `networkAwaiPlaywrightAutomationToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 4 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `AutomationOperation` (PK: `entityId`) — A governed browser automation run orchestrated via Playwright, tracking execution mode, validation digest, and outcome.
- `WasmArtifact` (PK: `entityId`) — A compiled WebAssembly module produced from ClojureScript source, tracked through publication and provenance.
- `DaemonService` (PK: `entityId`) — A long-running TypeScript daemon process that mediates XRPC calls and value-ref operations for the automation platform.
- `XrpcEndpoint` (PK: `entityId`) — A registered AT Protocol XRPC endpoint used by the automation pipeline for data retrieval and mutation.
- `MigrationRecord` (PK: `entityId`) — A record tracking schema or data migration steps applied to the ontology during platform evolution.
- `AppViewModule` (PK: `entityId`) — A front-end application module rendered via ClojureScript and served through Cloudflare Workers, providing the browser UI for automation operations.
