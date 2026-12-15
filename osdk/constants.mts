export const REPO_FULL_NAME = "cloud-itonami/app-itonami-communicator" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-communicator-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.communicatorcontrolplane" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCommunicator" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami Communicator Control Plane" as const;
export const ONTOLOGY_SUMMARY = "Ontology for orchestrating external conversations through Gmail and Outlook with agent decision layers, policy guardrails, and persistent conversation memory." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/communicator-control-plane-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CommunicationStrategy": "entityId",
  "DraftCandidate": "entityId",
  "DeliveryOrchestration": "entityId",
  "ConversationThread": "entityId",
  "PolicyGuardrail": "entityId",
  "FollowUpAction": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "generate-communication-strategy": {
    "objectType": "CommunicationStrategy",
    "primaryKey": "entityId"
  },
  "approve-draft-candidate": {
    "objectType": "DraftCandidate",
    "primaryKey": "entityId"
  },
  "execute-delivery-orchestration": {
    "objectType": "DeliveryOrchestration",
    "primaryKey": "entityId"
  },
  "close-conversation-thread": {
    "objectType": "ConversationThread",
    "primaryKey": "entityId"
  },
  "schedule-follow-up-action": {
    "objectType": "FollowUpAction",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
