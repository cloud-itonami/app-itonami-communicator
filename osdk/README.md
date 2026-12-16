<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-communicator — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-communicator-v1`
- **Display Name**: Itonami Communicator Control Plane
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `communicatorControlPlaneToRepositoryAnchor` -> `gov.RepositoryAnchor`, `communicatorControlPlaneToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 4 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ConversationThread` (PK: `entityId`) — Persistent record of an external communication thread spanning Gmail or Outlook, holding conversation memory and state.
- `CommunicationStrategy` (PK: `entityId`) — Agent-generated plan for tone, escalation, and send-path selection, adapted using emotional signals.
- `DraftCandidate` (PK: `entityId`) — A candidate message body produced by the agent component, subject to approval before delivery.
- `DeliveryOrchestration` (PK: `entityId`) — Execution record that selects provider, routes through mailer and external-service adapter, and tracks delivery outcome.
- `FollowUpAction` (PK: `entityId`) — Scheduled follow-up task linked to a conversation thread, ensuring continuity of external communication.
- `PolicyGuardrail` (PK: `entityId`) — Policy rule that constrains agent behavior, requiring approval for high-risk communication and enforcing egress posture.
