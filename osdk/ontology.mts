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
  description: "Common governed interface for cloud-itonami/app-itonami-logistics-operations under ADR-2608130100 and ADR-0093.",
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

export const objShipment = defineObject({
  apiName: "Shipment",
  displayName: "Shipment",
  pluralDisplayName: "Shipments",
  description: "A delivery unit tracked from dispatch to final delivery, representing a single parcel or pallet moving through the logistics network.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    trackingNumber: str(),
    originWarehouseCode: str(),
    destinationAddress: str(),
    weightKg: dbl(),
    status: str(),
    isPriority: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDeliveryRoute = defineObject({
  apiName: "DeliveryRoute",
  displayName: "Delivery Route",
  pluralDisplayName: "Delivery Routes",
  description: "A planned or executed route connecting a sequence of stops, used to optimize driver paths and estimate delivery windows.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    routeCode: str(),
    plannedDurationMinutes: int(),
    actualDurationMinutes: int(),
    startDepotCode: str(),
    status: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVehicle = defineObject({
  apiName: "Vehicle",
  displayName: "Vehicle",
  pluralDisplayName: "Vehicles",
  description: "A delivery vehicle registered in the fleet management system, capable of carrying shipments along assigned routes.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    licensePlate: str(),
    vehicleType: str(),
    maxPayloadKg: dbl(),
    currentOdometerKm: dbl(),
    isAvailable: bool(),
    lastMaintenanceAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDriver = defineObject({
  apiName: "Driver",
  displayName: "Driver",
  pluralDisplayName: "Drivers",
  description: "A licensed driver assigned to operate vehicles and execute delivery routes within the logistics network.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    driverName: str(),
    licenseClass: str(),
    homeDepotCode: str(),
    shiftStart: ts(),
    isActive: bool(),
    totalDeliveriesToday: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDeliveryEvent = defineObject({
  apiName: "DeliveryEvent",
  displayName: "Delivery Event",
  pluralDisplayName: "Delivery Events",
  description: "A timestamped event in the delivery lifecycle, such as pickup, in-transit scan, attempted delivery, or successful completion.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventType: str(),
    eventTimestamp: ts(),
    geolocationLat: dbl(),
    geolocationLng: dbl(),
    operatorId: str(),
    notes: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWarehouse = defineObject({
  apiName: "Warehouse",
  displayName: "Warehouse",
  pluralDisplayName: "Warehouses",
  description: "A physical distribution center or depot in the logistics network that serves as origin or destination for shipments and routes.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    warehouseCode: str(),
    region: str(),
    capacityUnits: int(),
    currentOccupancy: int(),
    isActive: bool(),
    lastInventoryCheckAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkShipmentAssignedToRoute = defineLink({
  apiName: "shipmentAssignedToRoute",
  one: {
    object: objShipment,
    metadata: {
      apiName: "shipmentsOnRoute",
      displayName: "shipmentsOnRoute",
      pluralDisplayName: "shipmentsOnRoute",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDeliveryRoute,
    metadata: {
      apiName: "assignedRoute",
      displayName: "assignedRoute",
      pluralDisplayName: "assignedRoute",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRouteOperatedByDriver = defineLink({
  apiName: "routeOperatedByDriver",
  one: {
    object: objDeliveryRoute,
    metadata: {
      apiName: "routesAssignedTo",
      displayName: "routesAssignedTo",
      pluralDisplayName: "routesAssignedTo",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDriver,
    metadata: {
      apiName: "operatingDriver",
      displayName: "operatingDriver",
      pluralDisplayName: "operatingDriver",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRouteUsesVehicle = defineLink({
  apiName: "routeUsesVehicle",
  one: {
    object: objDeliveryRoute,
    metadata: {
      apiName: "routesUsing",
      displayName: "routesUsing",
      pluralDisplayName: "routesUsing",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVehicle,
    metadata: {
      apiName: "assignedVehicle",
      displayName: "assignedVehicle",
      pluralDisplayName: "assignedVehicle",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkShipmentHasEvents = defineLink({
  apiName: "shipmentHasEvents",
  one: {
    object: objShipment,
    metadata: {
      apiName: "deliveryEvents",
      displayName: "deliveryEvents",
      pluralDisplayName: "deliveryEvents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDeliveryEvent,
    metadata: {
      apiName: "parentShipment",
      displayName: "parentShipment",
      pluralDisplayName: "parentShipment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkWarehouseOriginatesRoute = defineLink({
  apiName: "warehouseOriginatesRoute",
  one: {
    object: objWarehouse,
    metadata: {
      apiName: "routesFromWarehouse",
      displayName: "routesFromWarehouse",
      pluralDisplayName: "routesFromWarehouse",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDeliveryRoute,
    metadata: {
      apiName: "originWarehouse",
      displayName: "originWarehouse",
      pluralDisplayName: "originWarehouse",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionDispatchShipment = defineCreateObjectAction({
  objectType: objShipment,
  apiName: "dispatch-shipment",
  displayName: "Dispatch Shipment",
  description: "Assign a shipment to a delivery route and mark its status as in-transit.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    trackingNumber: reqStr(),
    originWarehouseCode: reqStr(),
    destinationAddress: reqStr(),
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
  description: "Log a new timestamped event against a shipment with geolocation and operator details.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventType: reqStr(),
    eventTimestamp: reqTs(),
    geolocationLat: reqDbl(),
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
  description: "Link a driver to a planned route and update the route status to active.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    routeCode: reqStr(),
    plannedDurationMinutes: reqInt(),
    actualDurationMinutes: reqInt(),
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
  description: "Mark a route as completed and record actual duration and all associated shipment statuses.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    routeCode: reqStr(),
    plannedDurationMinutes: reqInt(),
    actualDurationMinutes: reqInt(),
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
  description: "Toggle a vehicle's availability status and optionally record maintenance timestamp.",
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
