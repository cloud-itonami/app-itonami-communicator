import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objConversationThread = defineObject({
  apiName: "ConversationThread",
  displayName: "Conversation Thread",
  pluralDisplayName: "Conversation Threads",
  description: "Persistent record of an external communication thread spanning Gmail or Outlook, holding conversation memory and state.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    threadSubject: str(),
    provider: str(),
    externalThreadId: str(),
    lastActivityAt: ts(),
    isArchived: bool(),
    sentimentScore: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCommunicationStrategy = defineObject({
  apiName: "CommunicationStrategy",
  displayName: "Communication Strategy",
  pluralDisplayName: "Communication Strategys",
  description: "Agent-generated plan for tone, escalation, and send-path selection, adapted using emotional signals.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    strategyVersion: int(),
    toneDirective: str(),
    escalationLevel: int(),
    generatedAt: ts(),
    isApproved: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDraftCandidate = defineObject({
  apiName: "DraftCandidate",
  displayName: "Draft Candidate",
  pluralDisplayName: "Draft Candidates",
  description: "A candidate message body produced by the agent component, subject to approval before delivery.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    draftBody: str(),
    riskScore: dbl(),
    isApproved: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDeliveryOrchestration = defineObject({
  apiName: "DeliveryOrchestration",
  displayName: "Delivery Orchestration",
  pluralDisplayName: "Delivery Orchestrations",
  description: "Execution record that selects provider, routes through mailer and external-service adapter, and tracks delivery outcome.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    selectedProvider: str(),
    executedAt: ts(),
    deliveryStatus: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFollowUpAction = defineObject({
  apiName: "FollowUpAction",
  displayName: "Follow-Up Action",
  pluralDisplayName: "Follow-Up Actions",
  description: "Scheduled follow-up task linked to a conversation thread, ensuring continuity of external communication.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actionDescription: str(),
    scheduledFor: ts(),
    priority: int(),
    isCompleted: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPolicyGuardrail = defineObject({
  apiName: "PolicyGuardrail",
  displayName: "Policy Guardrail",
  pluralDisplayName: "Policy Guardrails",
  description: "Policy rule that constrains agent behavior, requiring approval for high-risk communication and enforcing egress posture.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    policyName: str(),
    riskThreshold: dbl(),
    isActive: bool(),
    lastEvaluatedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkThreadHasStrategy = defineLink({
  apiName: "threadHasStrategy",
  one: {
    object: objConversationThread,
    metadata: {
      apiName: "strategies",
      displayName: "strategies",
      pluralDisplayName: "strategies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCommunicationStrategy,
    metadata: {
      apiName: "thread",
      displayName: "thread",
      pluralDisplayName: "thread",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkStrategyProducedDraft = defineLink({
  apiName: "strategyProducedDraft",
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
      apiName: "strategy",
      displayName: "strategy",
      pluralDisplayName: "strategy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDraftExecutedViaOrchestration = defineLink({
  apiName: "draftExecutedViaOrchestration",
  one: {
    object: objDraftCandidate,
    metadata: {
      apiName: "orchestrations",
      displayName: "orchestrations",
      pluralDisplayName: "orchestrations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDeliveryOrchestration,
    metadata: {
      apiName: "draftCandidate",
      displayName: "draftCandidate",
      pluralDisplayName: "draftCandidate",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkThreadHasFollowUp = defineLink({
  apiName: "threadHasFollowUp",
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
      apiName: "thread",
      displayName: "thread",
      pluralDisplayName: "thread",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGuardrailConstrainsDraft = defineLink({
  apiName: "guardrailConstrainsDraft",
  one: {
    object: objPolicyGuardrail,
    metadata: {
      apiName: "constrainedDrafts",
      displayName: "constrainedDrafts",
      pluralDisplayName: "constrainedDrafts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDraftCandidate,
    metadata: {
      apiName: "guardrail",
      displayName: "guardrail",
      pluralDisplayName: "guardrail",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "communicatorControlPlaneToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "communicatorControlPlaneGovernedRecords",
      displayName: "communicatorControlPlaneGovernedRecords",
      pluralDisplayName: "communicatorControlPlaneGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objConversationThread,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "communicatorControlPlaneToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "communicatorControlPlaneDomainItems",
      displayName: "communicatorControlPlaneDomainItems",
      pluralDisplayName: "communicatorControlPlaneDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objConversationThread,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionApproveDraftCandidate = defineCreateObjectAction({
  objectType: objDraftCandidate,
  apiName: "approve-draft-candidate",
  displayName: "Approve Draft Candidate",
  description: "Approves a draft candidate for delivery, transitioning it from pending to approved state. Required for high-risk drafts above the policy guardrail threshold.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    draftBody: reqStr(),
    riskScore: reqDbl(),
    isApproved: reqBool(),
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
  description: "Marks a conversation thread as archived and closes it, preventing further outbound messages on the thread.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    threadSubject: reqStr(),
    provider: reqStr(),
    externalThreadId: reqStr(),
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
  description: "Triggers provider-native delivery through the mailer and external-service adapter, respecting egress posture and execution mode.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    selectedProvider: reqStr(),
    executedAt: reqTs(),
    deliveryStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGenerateCommunicationStrategy = defineCreateObjectAction({
  objectType: objCommunicationStrategy,
  apiName: "generate-communication-strategy",
  displayName: "Generate Communication Strategy",
  description: "Invokes the agent component to produce a new strategy version, adapting tone and escalation using emotional-analytics signals.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    strategyVersion: reqInt(),
    toneDirective: reqStr(),
    escalationLevel: reqInt(),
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
  description: "Creates a scheduled follow-up action linked to a conversation thread, ensuring continuity of external communication.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actionDescription: reqStr(),
    scheduledFor: reqTs(),
    priority: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivatePolicyGuardrail = defineCreateObjectAction({
  objectType: objPolicyGuardrail,
  apiName: "activate-policy-guardrail",
  displayName: "Activate Policy Guardrail",
  description: "Activates or deactivates a policy guardrail, updating the egress posture and risk threshold enforcement.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    policyName: reqStr(),
    riskThreshold: reqDbl(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
