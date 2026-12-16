import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objShipment = defineObject({
  apiName: "Shipment",
  displayName: "Shipment",
  pluralDisplayName: "Shipments",
  description: "A parcel or freight unit tracked from warehouse dispatch through final delivery.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    trackingNumber: str(),
    originWarehouseId: str(),
    destinationAddress: str(),
    weightKg: dbl(),
    priority: str(),
    dispatchedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDeliveryRoute = defineObject({
  apiName: "DeliveryRoute",
  displayName: "Delivery Route",
  pluralDisplayName: "Delivery Routes",
  description: "An ordered sequence of stops assigned to a driver for a given operational day.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    routeCode: str(),
    assignedDriverId: str(),
    plannedStops: int(),
    estimatedDurationMinutes: int(),
    startedAt: ts(),
    completedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDriver = defineObject({
  apiName: "Driver",
  displayName: "Driver",
  pluralDisplayName: "Drivers",
  description: "A licensed operator responsible for executing delivery routes.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    fullName: str(),
    licenseNumber: str(),
    homeBaseWarehouseId: str(),
    maxDailyStops: int(),
    isAvailable: bool(),
    lastActiveAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVehicle = defineObject({
  apiName: "Vehicle",
  displayName: "Vehicle",
  pluralDisplayName: "Vehicles",
  description: "A motorized transport unit used for route execution.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    licensePlate: str(),
    vehicleType: str(),
    maxPayloadKg: dbl(),
    currentOdometerKm: dbl(),
    isOperational: bool(),
    lastInspectionAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWarehouse = defineObject({
  apiName: "Warehouse",
  displayName: "Warehouse",
  pluralDisplayName: "Warehouses",
  description: "A physical distribution center that dispatches shipments and serves as a driver home base.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    facilityCode: str(),
    address: str(),
    capacityUnits: int(),
    currentOccupancy: int(),
    isOperational: bool(),
    lastAuditAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDeliveryEvent = defineObject({
  apiName: "DeliveryEvent",
  displayName: "Delivery Event",
  pluralDisplayName: "Delivery Events",
  description: "An immutable record of a single delivery milestone (pickup, en-route, delivered, failed).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    shipmentId: str(),
    eventType: str(),
    eventTimestamp: ts(),
    geolocationLat: dbl(),
    geolocationLng: dbl(),
    notes: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkShipmentAssignedToRoute = defineLink({
  apiName: "shipmentAssignedToRoute",
  one: {
    object: objShipment,
    metadata: {
      apiName: "route",
      displayName: "route",
      pluralDisplayName: "route",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDeliveryRoute,
    metadata: {
      apiName: "shipments",
      displayName: "shipments",
      pluralDisplayName: "shipments",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRouteAssignedToDriver = defineLink({
  apiName: "routeAssignedToDriver",
  one: {
    object: objDeliveryRoute,
    metadata: {
      apiName: "driver",
      displayName: "driver",
      pluralDisplayName: "driver",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDriver,
    metadata: {
      apiName: "routes",
      displayName: "routes",
      pluralDisplayName: "routes",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDriverOperatesVehicle = defineLink({
  apiName: "driverOperatesVehicle",
  one: {
    object: objDriver,
    metadata: {
      apiName: "vehicle",
      displayName: "vehicle",
      pluralDisplayName: "vehicle",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVehicle,
    metadata: {
      apiName: "drivers",
      displayName: "drivers",
      pluralDisplayName: "drivers",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkWarehouseDispatchesShipment = defineLink({
  apiName: "warehouseDispatchesShipment",
  one: {
    object: objWarehouse,
    metadata: {
      apiName: "shipment",
      displayName: "shipment",
      pluralDisplayName: "shipment",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objShipment,
    metadata: {
      apiName: "dispatchedShipments",
      displayName: "dispatchedShipments",
      pluralDisplayName: "dispatchedShipments",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkShipmentHasDeliveryEvent = defineLink({
  apiName: "shipmentHasDeliveryEvent",
  one: {
    object: objShipment,
    metadata: {
      apiName: "deliveryEvent",
      displayName: "deliveryEvent",
      pluralDisplayName: "deliveryEvent",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDeliveryEvent,
    metadata: {
      apiName: "events",
      displayName: "events",
      pluralDisplayName: "events",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "logisticsOperationsToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "logisticsOperationsGovernedRecords",
      displayName: "logisticsOperationsGovernedRecords",
      pluralDisplayName: "logisticsOperationsGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objShipment,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "logisticsOperationsToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "logisticsOperationsDomainItems",
      displayName: "logisticsOperationsDomainItems",
      pluralDisplayName: "logisticsOperationsDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objShipment,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionDispatchShipment = defineCreateObjectAction({
  objectType: objShipment,
  apiName: "dispatch-shipment",
  displayName: "Dispatch Shipment",
  description: "Assigns a shipment to a delivery route and records the dispatch timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    trackingNumber: reqStr(),
    originWarehouseId: reqStr(),
    destinationAddress: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssignDriverToRoute = defineCreateObjectAction({
  objectType: objDeliveryRoute,
  apiName: "assign-driver-to-route",
  displayName: "Assign Driver to Route",
  description: "Links a driver to a delivery route and validates license and availability.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    routeCode: reqStr(),
    assignedDriverId: reqStr(),
    plannedStops: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteRoute = defineCreateObjectAction({
  objectType: objDeliveryRoute,
  apiName: "complete-route",
  displayName: "Complete Route",
  description: "Marks a delivery route as completed and records the completion timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    routeCode: reqStr(),
    assignedDriverId: reqStr(),
    plannedStops: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordDeliveryEvent = defineCreateObjectAction({
  objectType: objDeliveryEvent,
  apiName: "record-delivery-event",
  displayName: "Record Delivery Event",
  description: "Appends an immutable delivery event to a shipment's event timeline.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    shipmentId: reqStr(),
    eventType: reqStr(),
    eventTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateVehicleAvailability = defineCreateObjectAction({
  objectType: objVehicle,
  apiName: "update-vehicle-availability",
  displayName: "Update Vehicle Availability",
  description: "Toggles a vehicle's operational status and records the last inspection date.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    licensePlate: reqStr(),
    vehicleType: reqStr(),
    maxPayloadKg: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
