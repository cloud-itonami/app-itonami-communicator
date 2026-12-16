export const REPO_FULL_NAME = "cloud-itonami/app-itonami-communicator" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-communicator-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.communicatorcontrolplane" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCommunicator" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami Communicator Control Plane" as const;
export const ONTOLOGY_SUMMARY = "Ontology for orchestrating external conversations through Gmail and Outlook with policy guardrails, approval workflows, and emotional-aware strategy adaptation." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "communicatorControlPlaneToRepositoryAnchor",
    "fromObject": "ConversationThread",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "communicatorControlPlaneToCanonicalParent",
    "fromObject": "ConversationThread",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 4 as const;
export const SDK_PACKAGE_NAME = "@itonami/communicator-control-plane-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ConversationThread": "entityId",
  "CommunicationStrategy": "entityId",
  "DraftCandidate": "entityId",
  "DeliveryOrchestration": "entityId",
  "FollowUpAction": "entityId",
  "PolicyGuardrail": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "approve-draft-candidate": {
    "objectType": "DraftCandidate",
    "primaryKey": "entityId"
  },
  "close-conversation-thread": {
    "objectType": "ConversationThread",
    "primaryKey": "entityId"
  },
  "execute-delivery-orchestration": {
    "objectType": "DeliveryOrchestration",
    "primaryKey": "entityId"
  },
  "generate-communication-strategy": {
    "objectType": "CommunicationStrategy",
    "primaryKey": "entityId"
  },
  "schedule-follow-up-action": {
    "objectType": "FollowUpAction",
    "primaryKey": "entityId"
  },
  "activate-policy-guardrail": {
    "objectType": "PolicyGuardrail",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
