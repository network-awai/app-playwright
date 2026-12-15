import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace runAutomationOperation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    isIdempotent: {
      displayName: 'IsIdempotent';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastExecutedAt: {
      displayName: 'LastExecutedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    operationName: {
      displayName: 'OperationName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    selector: {
      displayName: 'Selector';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    timeoutMs: {
      displayName: 'TimeoutMs';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Execute a browser automation operation and record the execution timestamp.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isIdempotent?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastExecutedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly operationName: ActionParam.PrimitiveType<'string'>;

    readonly selector: ActionParam.PrimitiveType<'string'>;

    readonly timeoutMs: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Execute a browser automation operation and record the execution timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: runAutomationOperation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<runAutomationOperation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Execute a browser automation operation and record the execution timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isIdempotent]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastExecutedAt]
 * @param {ActionParam.PrimitiveType<"string">} operationName
 * @param {ActionParam.PrimitiveType<"string">} selector
 * @param {ActionParam.PrimitiveType<"integer">} timeoutMs
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface runAutomationOperation extends ActionDefinition<runAutomationOperation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'runAutomationOperation';
    description: 'Execute a browser automation operation and record the execution timestamp.';
    displayName: 'Run Automation Operation';
    modifiedEntities: {
      AutomationOperation: {
        created: true;
        modified: false;
      };
    };
    parameters: runAutomationOperation.ParamsDefinition;
    rid: 'ri.action.run-automation-operation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'run-automation-operation';

    signatures: runAutomationOperation.Signatures;
  };
  apiName: 'runAutomationOperation';
  type: 'action';
  unsanitizedApiName: 'run-automation-operation';
  osdkMetadata: typeof $osdkMetadata;
}

export const runAutomationOperation: runAutomationOperation = {
  apiName: 'runAutomationOperation',
  type: 'action',
  unsanitizedApiName: 'run-automation-operation',
  osdkMetadata: $osdkMetadata,
};
