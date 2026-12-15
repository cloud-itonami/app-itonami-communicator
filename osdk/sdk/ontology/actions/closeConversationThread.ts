import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace closeConversationThread {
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
    followUpDueAt: {
      displayName: 'FollowUpDueAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastActivityAt: {
      displayName: 'LastActivityAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    messageCount: {
      displayName: 'MessageCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    threadSubject: {
      displayName: 'ThreadSubject';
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
   * Marks a conversation thread as inactive and archives its state.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly followUpDueAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastActivityAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly messageCount: ActionParam.PrimitiveType<'integer'>;

    readonly threadSubject: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a conversation thread as inactive and archives its state.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: closeConversationThread.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<closeConversationThread.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a conversation thread as inactive and archives its state.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [followUpDueAt]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} lastActivityAt
 * @param {ActionParam.PrimitiveType<"integer">} messageCount
 * @param {ActionParam.PrimitiveType<"string">} threadSubject
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface closeConversationThread extends ActionDefinition<closeConversationThread.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'closeConversationThread';
    description: 'Marks a conversation thread as inactive and archives its state.';
    displayName: 'Close Conversation Thread';
    modifiedEntities: {
      ConversationThread: {
        created: true;
        modified: false;
      };
    };
    parameters: closeConversationThread.ParamsDefinition;
    rid: 'ri.action.close-conversation-thread';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'close-conversation-thread';

    signatures: closeConversationThread.Signatures;
  };
  apiName: 'closeConversationThread';
  type: 'action';
  unsanitizedApiName: 'close-conversation-thread';
  osdkMetadata: typeof $osdkMetadata;
}

export const closeConversationThread: closeConversationThread = {
  apiName: 'closeConversationThread',
  type: 'action',
  unsanitizedApiName: 'close-conversation-thread',
  osdkMetadata: $osdkMetadata,
};
