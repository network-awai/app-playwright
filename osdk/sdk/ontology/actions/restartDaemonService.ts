import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace restartDaemonService {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    avgLatencyMs: {
      displayName: 'AvgLatencyMs';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    isHealthy: {
      displayName: 'IsHealthy';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    maxConcurrency: {
      displayName: 'MaxConcurrency';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    servicePort: {
      displayName: 'ServicePort';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    startedAt: {
      displayName: 'StartedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Trigger a restart of the daemon process and reset health status.
   */
  export interface Params {
    readonly avgLatencyMs?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isHealthy: ActionParam.PrimitiveType<'boolean'>;

    readonly maxConcurrency: ActionParam.PrimitiveType<'integer'>;

    readonly servicePort: ActionParam.PrimitiveType<'integer'>;

    readonly startedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Trigger a restart of the daemon process and reset health status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: restartDaemonService.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<restartDaemonService.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Trigger a restart of the daemon process and reset health status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [avgLatencyMs]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isHealthy
 * @param {ActionParam.PrimitiveType<"integer">} maxConcurrency
 * @param {ActionParam.PrimitiveType<"integer">} servicePort
 * @param {ActionParam.PrimitiveType<"timestamp">} [startedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface restartDaemonService extends ActionDefinition<restartDaemonService.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'restartDaemonService';
    description: 'Trigger a restart of the daemon process and reset health status.';
    displayName: 'Restart Daemon Service';
    modifiedEntities: {
      DaemonService: {
        created: true;
        modified: false;
      };
    };
    parameters: restartDaemonService.ParamsDefinition;
    rid: 'ri.action.restart-daemon-service';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'restart-daemon-service';

    signatures: restartDaemonService.Signatures;
  };
  apiName: 'restartDaemonService';
  type: 'action';
  unsanitizedApiName: 'restart-daemon-service';
  osdkMetadata: typeof $osdkMetadata;
}

export const restartDaemonService: restartDaemonService = {
  apiName: 'restartDaemonService',
  type: 'action',
  unsanitizedApiName: 'restart-daemon-service',
  osdkMetadata: $osdkMetadata,
};
