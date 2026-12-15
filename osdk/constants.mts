export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-2930" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-293-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.autopartsmanufacturing" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic2930" as const;
export const ONTOLOGY_DISPLAY_NAME = "Auto-Parts Manufacturing Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 2930 — manufacture of parts and accessories for motor vehicles, covering part-lot intake, PPAP evidence verification, process-capability defect screening, robot inspection, and" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/auto-parts-manufacturing-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "PartLot": "entityId",
  "PpapEvidence": "entityId",
  "ProcessCapabilityRecord": "entityId",
  "RobotInspection": "entityId",
  "PpapCertificate": "entityId",
  "ManufacturingPhase": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "intake-part-lot": {
    "objectType": "PartLot",
    "primaryKey": "entityId"
  },
  "verify-ppap-evidence": {
    "objectType": "PpapEvidence",
    "primaryKey": "entityId"
  },
  "screen-process-capability": {
    "objectType": "ProcessCapabilityRecord",
    "primaryKey": "entityId"
  },
  "run-robot-inspection": {
    "objectType": "RobotInspection",
    "primaryKey": "entityId"
  },
  "issue-ppap-certificate": {
    "objectType": "PpapCertificate",
    "primaryKey": "entityId"
  },
  "complete-manufacturing-phase": {
    "objectType": "ManufacturingPhase",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
