export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-2431" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-243-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.ironsteelcastingfoundry" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic2431" as const;
export const ONTOLOGY_DISPLAY_NAME = "Casting Foundry Plant Operations" as const;
export const ONTOLOGY_SUMMARY = "Ontology for iron-and-steel casting foundry plant operations covering production batches, furnace maintenance, safety concerns, and shipment coordination under an autonomous Governor with append-only" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/iron-steel-casting-foundry-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProductionBatch": "batchId",
  "FurnaceMaintenanceRecord": "maintenanceId",
  "SafetyConcern": "concernId",
  "ShipmentOrder": "shipmentId",
  "AuditLedgerEntry": "entryId",
  "MoldTooling": "moldId"
} as const;
export const ACTION_BINDINGS = {
  "log-production-batch": {
    "objectType": "ProductionBatch",
    "primaryKey": "batchId"
  },
  "schedule-furnace-maintenance": {
    "objectType": "FurnaceMaintenanceRecord",
    "primaryKey": "maintenanceId"
  },
  "flag-safety-concern": {
    "objectType": "SafetyConcern",
    "primaryKey": "concernId"
  },
  "coordinate-shipment": {
    "objectType": "ShipmentOrder",
    "primaryKey": "shipmentId"
  },
  "retire-mold-tooling": {
    "objectType": "MoldTooling",
    "primaryKey": "moldId"
  },
  "append-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entryId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
