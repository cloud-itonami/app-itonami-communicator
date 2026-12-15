import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace generateCommunicationStrategy {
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
    escalationLevel: {
      displayName: 'EscalationLevel';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    requiresApproval: {
      displayName: 'RequiresApproval';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    strategyTitle: {
      displayName: 'StrategyTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    toneProfile: {
      displayName: 'ToneProfile';
      multiplicity: false;
      nullable: false;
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
   * Creates a new communication strategy based on emotional analytics signals and policy guardrails.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly escalationLevel: ActionParam.PrimitiveType<'integer'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly requiresApproval?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly strategyTitle: ActionParam.PrimitiveType<'string'>;

    readonly toneProfile: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new communication strategy based on emotional analytics signals and policy guardrails.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: generateCommunicationStrategy.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<generateCommunicationStrategy.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new communication strategy based on emotional analytics signals and policy guardrails.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"integer">} escalationLevel
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [requiresApproval]
 * @param {ActionParam.PrimitiveType<"string">} strategyTitle
 * @param {ActionParam.PrimitiveType<"string">} toneProfile
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface generateCommunicationStrategy extends ActionDefinition<generateCommunicationStrategy.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'generateCommunicationStrategy';
    description: 'Creates a new communication strategy based on emotional analytics signals and policy guardrails.';
    displayName: 'Generate Communication Strategy';
    modifiedEntities: {
      CommunicationStrategy: {
        created: true;
        modified: false;
      };
    };
    parameters: generateCommunicationStrategy.ParamsDefinition;
    rid: 'ri.action.generate-communication-strategy';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'generate-communication-strategy';

    signatures: generateCommunicationStrategy.Signatures;
  };
  apiName: 'generateCommunicationStrategy';
  type: 'action';
  unsanitizedApiName: 'generate-communication-strategy';
  osdkMetadata: typeof $osdkMetadata;
}

export const generateCommunicationStrategy: generateCommunicationStrategy = {
  apiName: 'generateCommunicationStrategy',
  type: 'action',
  unsanitizedApiName: 'generate-communication-strategy',
  osdkMetadata: $osdkMetadata,
};
