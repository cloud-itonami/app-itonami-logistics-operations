import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateVehicleAvailability {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    currentOdometerKm: {
      displayName: 'CurrentOdometerKm';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isOperational: {
      displayName: 'IsOperational';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastInspectionAt: {
      displayName: 'LastInspectionAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    licensePlate: {
      displayName: 'LicensePlate';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    maxPayloadKg: {
      displayName: 'MaxPayloadKg';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    vehicleType: {
      displayName: 'VehicleType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Toggles a vehicle's operational status and records the last inspection date.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currentOdometerKm?: ActionParam.PrimitiveType<'double'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isOperational?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastInspectionAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly licensePlate: ActionParam.PrimitiveType<'string'>;

    readonly maxPayloadKg: ActionParam.PrimitiveType<'double'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly vehicleType: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Toggles a vehicle's operational status and records the last inspection date.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateVehicleAvailability.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateVehicleAvailability.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Toggles a vehicle's operational status and records the last inspection date.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} [currentOdometerKm]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isOperational]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastInspectionAt]
 * @param {ActionParam.PrimitiveType<"string">} licensePlate
 * @param {ActionParam.PrimitiveType<"double">} maxPayloadKg
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} vehicleType
 */
export interface updateVehicleAvailability extends ActionDefinition<updateVehicleAvailability.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateVehicleAvailability';
    description: "Toggles a vehicle's operational status and records the last inspection date.";
    displayName: 'Update Vehicle Availability';
    modifiedEntities: {
      Vehicle: {
        created: true;
        modified: false;
      };
    };
    parameters: updateVehicleAvailability.ParamsDefinition;
    rid: 'ri.action.update-vehicle-availability';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-vehicle-availability';

    signatures: updateVehicleAvailability.Signatures;
  };
  apiName: 'updateVehicleAvailability';
  type: 'action';
  unsanitizedApiName: 'update-vehicle-availability';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateVehicleAvailability: updateVehicleAvailability = {
  apiName: 'updateVehicleAvailability',
  type: 'action',
  unsanitizedApiName: 'update-vehicle-availability',
  osdkMetadata: $osdkMetadata,
};
