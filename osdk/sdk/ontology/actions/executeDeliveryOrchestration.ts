import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace executeDeliveryOrchestration {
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
    fallbackProvider: {
      displayName: 'FallbackProvider';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastAttemptAt: {
      displayName: 'LastAttemptAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    providerSelection: {
      displayName: 'ProviderSelection';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    retryDelayMs: {
      displayName: 'RetryDelayMs';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    sendAttemptCount: {
      displayName: 'SendAttemptCount';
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
   * Triggers provider selection and message send through the mailer and external-service-adapter.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fallbackProvider?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastAttemptAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly providerSelection: ActionParam.PrimitiveType<'string'>;

    readonly retryDelayMs: ActionParam.PrimitiveType<'integer'>;

    readonly sendAttemptCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Triggers provider selection and message send through the mailer and external-service-adapter.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: executeDeliveryOrchestration.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<executeDeliveryOrchestration.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Triggers provider selection and message send through the mailer and external-service-adapter.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [fallbackProvider]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastAttemptAt]
 * @param {ActionParam.PrimitiveType<"string">} providerSelection
 * @param {ActionParam.PrimitiveType<"integer">} retryDelayMs
 * @param {ActionParam.PrimitiveType<"integer">} sendAttemptCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface executeDeliveryOrchestration extends ActionDefinition<executeDeliveryOrchestration.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'executeDeliveryOrchestration';
    description: 'Triggers provider selection and message send through the mailer and external-service-adapter.';
    displayName: 'Execute Delivery Orchestration';
    modifiedEntities: {
      DeliveryOrchestration: {
        created: true;
        modified: false;
      };
    };
    parameters: executeDeliveryOrchestration.ParamsDefinition;
    rid: 'ri.action.execute-delivery-orchestration';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'execute-delivery-orchestration';

    signatures: executeDeliveryOrchestration.Signatures;
  };
  apiName: 'executeDeliveryOrchestration';
  type: 'action';
  unsanitizedApiName: 'execute-delivery-orchestration';
  osdkMetadata: typeof $osdkMetadata;
}

export const executeDeliveryOrchestration: executeDeliveryOrchestration = {
  apiName: 'executeDeliveryOrchestration',
  type: 'action',
  unsanitizedApiName: 'execute-delivery-orchestration',
  osdkMetadata: $osdkMetadata,
};
