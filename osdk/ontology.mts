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
  description: "Common governed interface for cloud-itonami/app-itonami-communicator under ADR-2608130100 and ADR-0093.",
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

export const objCommunicationStrategy = defineObject({
  apiName: "CommunicationStrategy",
  displayName: "Communication Strategy",
  pluralDisplayName: "Communication Strategys",
  description: "A planned communication approach produced by the agent component, including tone, escalation path, and approval requirements.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    strategyTitle: str(),
    toneProfile: str(),
    escalationLevel: int(),
    requiresApproval: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDraftCandidate = defineObject({
  apiName: "DraftCandidate",
  displayName: "Draft Candidate",
  pluralDisplayName: "Draft Candidates",
  description: "A draft message body produced by the agent component as part of a communication strategy.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    subjectLine: str(),
    bodyContent: str(),
    wordCount: int(),
    sentimentScore: dbl(),
    generatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDeliveryOrchestration = defineObject({
  apiName: "DeliveryOrchestration",
  displayName: "Delivery Orchestration",
  pluralDisplayName: "Delivery Orchestrations",
  description: "A record tracking provider selection, send attempt, retry logic, and fallback routing for a message delivery.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    providerSelection: str(),
    sendAttemptCount: int(),
    retryDelayMs: int(),
    fallbackProvider: str(),
    lastAttemptAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objConversationThread = defineObject({
  apiName: "ConversationThread",
  displayName: "Conversation Thread",
  pluralDisplayName: "Conversation Threads",
  description: "A persistent conversation thread managed by the conversation-memory component, tracking state and follow-up actions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    threadSubject: str(),
    messageCount: int(),
    lastActivityAt: ts(),
    isActive: bool(),
    followUpDueAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPolicyGuardrail = defineObject({
  apiName: "PolicyGuardrail",
  displayName: "Policy Guardrail",
  pluralDisplayName: "Policy Guardrails",
  description: "A policy rule that constrains communication behavior, such as approval requirements or prohibited content patterns.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    policyName: str(),
    policyCategory: str(),
    enforcementLevel: int(),
    isEnabled: bool(),
    lastModifiedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFollowUpAction = defineObject({
  apiName: "FollowUpAction",
  displayName: "Follow-Up Action",
  pluralDisplayName: "Follow-Up Actions",
  description: "A first-class object representing a scheduled follow-up action derived from conversation state.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actionDescription: str(),
    priority: int(),
    dueAt: ts(),
    isCompleted: bool(),
    assignedTo: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkStrategyProducesDraft = defineLink({
  apiName: "strategyProducesDraft",
  one: {
    object: objCommunicationStrategy,
    metadata: {
      apiName: "draftCandidates",
      displayName: "draftCandidates",
      pluralDisplayName: "draftCandidates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDraftCandidate,
    metadata: {
      apiName: "producingStrategy",
      displayName: "producingStrategy",
      pluralDisplayName: "producingStrategy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDraftDeliveredVia = defineLink({
  apiName: "draftDeliveredVia",
  one: {
    object: objDraftCandidate,
    metadata: {
      apiName: "deliveryOrchestrations",
      displayName: "deliveryOrchestrations",
      pluralDisplayName: "deliveryOrchestrations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDeliveryOrchestration,
    metadata: {
      apiName: "sourceDraft",
      displayName: "sourceDraft",
      pluralDisplayName: "sourceDraft",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkThreadContainsDraft = defineLink({
  apiName: "threadContainsDraft",
  one: {
    object: objConversationThread,
    metadata: {
      apiName: "drafts",
      displayName: "drafts",
      pluralDisplayName: "drafts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDraftCandidate,
    metadata: {
      apiName: "parentThread",
      displayName: "parentThread",
      pluralDisplayName: "parentThread",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGuardrailConstrainsStrategy = defineLink({
  apiName: "guardrailConstrainsStrategy",
  one: {
    object: objPolicyGuardrail,
    metadata: {
      apiName: "constrainedStrategies",
      displayName: "constrainedStrategies",
      pluralDisplayName: "constrainedStrategies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCommunicationStrategy,
    metadata: {
      apiName: "governingGuardrail",
      displayName: "governingGuardrail",
      pluralDisplayName: "governingGuardrail",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkThreadTriggersFollowUp = defineLink({
  apiName: "threadTriggersFollowUp",
  one: {
    object: objConversationThread,
    metadata: {
      apiName: "followUpActions",
      displayName: "followUpActions",
      pluralDisplayName: "followUpActions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFollowUpAction,
    metadata: {
      apiName: "originatingThread",
      displayName: "originatingThread",
      pluralDisplayName: "originatingThread",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionGenerateCommunicationStrategy = defineCreateObjectAction({
  objectType: objCommunicationStrategy,
  apiName: "generate-communication-strategy",
  displayName: "Generate Communication Strategy",
  description: "Creates a new communication strategy based on emotional analytics signals and policy guardrails.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    strategyTitle: reqStr(),
    toneProfile: reqStr(),
    escalationLevel: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveDraftCandidate = defineCreateObjectAction({
  objectType: objDraftCandidate,
  apiName: "approve-draft-candidate",
  displayName: "Approve Draft Candidate",
  description: "Marks a draft candidate as approved for delivery, satisfying high-risk approval requirements.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    subjectLine: reqStr(),
    bodyContent: reqStr(),
    wordCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExecuteDeliveryOrchestration = defineCreateObjectAction({
  objectType: objDeliveryOrchestration,
  apiName: "execute-delivery-orchestration",
  displayName: "Execute Delivery Orchestration",
  description: "Triggers provider selection and message send through the mailer and external-service-adapter.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    providerSelection: reqStr(),
    sendAttemptCount: reqInt(),
    retryDelayMs: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCloseConversationThread = defineCreateObjectAction({
  objectType: objConversationThread,
  apiName: "close-conversation-thread",
  displayName: "Close Conversation Thread",
  description: "Marks a conversation thread as inactive and archives its state.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    threadSubject: reqStr(),
    messageCount: reqInt(),
    lastActivityAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleFollowUpAction = defineCreateObjectAction({
  objectType: objFollowUpAction,
  apiName: "schedule-follow-up-action",
  displayName: "Schedule Follow-Up Action",
  description: "Creates a new follow-up action with priority and due date derived from thread state.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actionDescription: reqStr(),
    priority: reqInt(),
    dueAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
