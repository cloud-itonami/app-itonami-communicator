import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveDraftCandidate {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    bodyContent: {
      displayName: 'BodyContent';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    generatedAt: {
      displayName: 'GeneratedAt';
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
    sentimentScore: {
      displayName: 'SentimentScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    subjectLine: {
      displayName: 'SubjectLine';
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
    wordCount: {
      displayName: 'WordCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
  };

  /**
   * Marks a draft candidate as approved for delivery, satisfying high-risk approval requirements.
   */
  export interface Params {
    readonly bodyContent: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly generatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly sentimentScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly subjectLine: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly wordCount: ActionParam.PrimitiveType<'integer'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a draft candidate as approved for delivery, satisfying high-risk approval requirements.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveDraftCandidate.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveDraftCandidate.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a draft candidate as approved for delivery, satisfying high-risk approval requirements.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} bodyContent
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [generatedAt]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} [sentimentScore]
 * @param {ActionParam.PrimitiveType<"string">} subjectLine
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} wordCount
 */
export interface approveDraftCandidate extends ActionDefinition<approveDraftCandidate.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveDraftCandidate';
    description: 'Marks a draft candidate as approved for delivery, satisfying high-risk approval requirements.';
    displayName: 'Approve Draft Candidate';
    modifiedEntities: {
      DraftCandidate: {
        created: true;
        modified: false;
      };
    };
    parameters: approveDraftCandidate.ParamsDefinition;
    rid: 'ri.action.approve-draft-candidate';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-draft-candidate';

    signatures: approveDraftCandidate.Signatures;
  };
  apiName: 'approveDraftCandidate';
  type: 'action';
  unsanitizedApiName: 'approve-draft-candidate';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveDraftCandidate: approveDraftCandidate = {
  apiName: 'approveDraftCandidate',
  type: 'action',
  unsanitizedApiName: 'approve-draft-candidate',
  osdkMetadata: $osdkMetadata,
};
