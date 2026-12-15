import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerXrpcEndpoint {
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
    endpointPath: {
      displayName: 'EndpointPath';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isProxyEnabled: {
      displayName: 'IsProxyEnabled';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    method: {
      displayName: 'Method';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    namespace: {
      displayName: 'Namespace';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registeredAt: {
      displayName: 'RegisteredAt';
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
   * Register a new AT Protocol XRPC endpoint for proxying or direct invocation.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly endpointPath: ActionParam.PrimitiveType<'string'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isProxyEnabled?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly method: ActionParam.PrimitiveType<'string'>;

    readonly namespace: ActionParam.PrimitiveType<'string'>;

    readonly registeredAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register a new AT Protocol XRPC endpoint for proxying or direct invocation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerXrpcEndpoint.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerXrpcEndpoint.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Register a new AT Protocol XRPC endpoint for proxying or direct invocation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} endpointPath
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isProxyEnabled]
 * @param {ActionParam.PrimitiveType<"string">} method
 * @param {ActionParam.PrimitiveType<"string">} namespace
 * @param {ActionParam.PrimitiveType<"timestamp">} [registeredAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerXrpcEndpoint extends ActionDefinition<registerXrpcEndpoint.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerXrpcEndpoint';
    description: 'Register a new AT Protocol XRPC endpoint for proxying or direct invocation.';
    displayName: 'Register XRPC Endpoint';
    modifiedEntities: {
      XrpcEndpoint: {
        created: true;
        modified: false;
      };
    };
    parameters: registerXrpcEndpoint.ParamsDefinition;
    rid: 'ri.action.register-xrpc-endpoint';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-xrpc-endpoint';

    signatures: registerXrpcEndpoint.Signatures;
  };
  apiName: 'registerXrpcEndpoint';
  type: 'action';
  unsanitizedApiName: 'register-xrpc-endpoint';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerXrpcEndpoint: registerXrpcEndpoint = {
  apiName: 'registerXrpcEndpoint',
  type: 'action',
  unsanitizedApiName: 'register-xrpc-endpoint',
  osdkMetadata: $osdkMetadata,
};
