import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace assignDriverToRoute {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actualDurationMinutes: {
      displayName: 'ActualDurationMinutes';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    plannedDurationMinutes: {
      displayName: 'PlannedDurationMinutes';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    routeCode: {
      displayName: 'RouteCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    startDepotCode: {
      displayName: 'StartDepotCode';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    status: {
      displayName: 'Status';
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
  };

  /**
   * Link a driver to a planned route and update the route status to active.
   */
  export interface Params {
    readonly actualDurationMinutes: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly plannedDurationMinutes: ActionParam.PrimitiveType<'integer'>;

    readonly routeCode: ActionParam.PrimitiveType<'string'>;

    readonly startDepotCode?: ActionParam.PrimitiveType<'string'> | null;

    readonly status?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Link a driver to a planned route and update the route status to active.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: assignDriverToRoute.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<assignDriverToRoute.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Link a driver to a planned route and update the route status to active.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} actualDurationMinutes
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} plannedDurationMinutes
 * @param {ActionParam.PrimitiveType<"string">} routeCode
 * @param {ActionParam.PrimitiveType<"string">} [startDepotCode]
 * @param {ActionParam.PrimitiveType<"string">} [status]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface assignDriverToRoute extends ActionDefinition<assignDriverToRoute.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'assignDriverToRoute';
    description: 'Link a driver to a planned route and update the route status to active.';
    displayName: 'Assign Driver to Route';
    modifiedEntities: {
      DeliveryRoute: {
        created: true;
        modified: false;
      };
    };
    parameters: assignDriverToRoute.ParamsDefinition;
    rid: 'ri.action.assign-driver-to-route';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'assign-driver-to-route';

    signatures: assignDriverToRoute.Signatures;
  };
  apiName: 'assignDriverToRoute';
  type: 'action';
  unsanitizedApiName: 'assign-driver-to-route';
  osdkMetadata: typeof $osdkMetadata;
}

export const assignDriverToRoute: assignDriverToRoute = {
  apiName: 'assignDriverToRoute',
  type: 'action',
  unsanitizedApiName: 'assign-driver-to-route',
  osdkMetadata: $osdkMetadata,
};
