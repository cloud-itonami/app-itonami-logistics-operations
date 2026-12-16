<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-logistics-operations — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-logistics-operations-v1`
- **Display Name**: Logistics Operations Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `logisticsOperationsToRepositoryAnchor` -> `gov.RepositoryAnchor`, `logisticsOperationsToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `Shipment` (PK: `entityId`) — A parcel or freight unit tracked from warehouse dispatch through final delivery.
- `DeliveryRoute` (PK: `entityId`) — An ordered sequence of stops assigned to a driver for a given operational day.
- `Driver` (PK: `entityId`) — A licensed operator responsible for executing delivery routes.
- `Vehicle` (PK: `entityId`) — A motorized transport unit used for route execution.
- `Warehouse` (PK: `entityId`) — A physical distribution center that dispatches shipments and serves as a driver home base.
- `DeliveryEvent` (PK: `entityId`) — An immutable record of a single delivery milestone (pickup, en-route, delivered, failed).
