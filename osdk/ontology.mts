import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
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

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objProductionBatch = defineObject({
  apiName: "ProductionBatch",
  displayName: "Production Batch",
  pluralDisplayName: "Production Batchs",
  description: "A single casting production run logged on the foundry floor, tracking alloy grade, pour weight, and defect rate through the melting-furnace to shakeout line.",
  primaryKeyPropertyApiName: "batchId",
  titlePropertyApiName: "batchId",
  implementsInterfaces: interfaceMapping,
  properties: {
    batchId: str(),
    alloyGrade: str(),
    pourWeightKg: dbl(),
    defectRatePercent: dbl(),
    meltStartTimestamp: ts(),
    shakeoutComplete: bool(),
    maintenanceId: str(),
    concernId: str(),
    entryId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFurnaceMaintenanceRecord = defineObject({
  apiName: "FurnaceMaintenanceRecord",
  displayName: "Furnace Maintenance Record",
  pluralDisplayName: "Furnace Maintenance Records",
  description: "Scheduled or completed maintenance event for a melting furnace, cupola, electric-arc, or induction unit.",
  primaryKeyPropertyApiName: "maintenanceId",
  titlePropertyApiName: "maintenanceId",
  implementsInterfaces: interfaceMapping,
  properties: {
    maintenanceId: str(),
    furnaceType: str(),
    scheduledDate: ts(),
    completedDate: ts(),
    isUrgent: bool(),
    technicianNotes: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyConcern = defineObject({
  apiName: "SafetyConcern",
  displayName: "Safety Concern",
  pluralDisplayName: "Safety Concerns",
  description: "A flagged safety issue on the foundry floor, ranging from molten-metal splash risk to refractory lining degradation.",
  primaryKeyPropertyApiName: "concernId",
  titlePropertyApiName: "concernId",
  implementsInterfaces: interfaceMapping,
  properties: {
    concernId: str(),
    severityLevel: int(),
    locationZone: str(),
    isResolved: bool(),
    flaggedTimestamp: ts(),
    resolvedTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objShipmentOrder = defineObject({
  apiName: "ShipmentOrder",
  displayName: "Shipment Order",
  pluralDisplayName: "Shipment Orders",
  description: "An outbound iron or steel casting shipment coordinated from the foundry to a downstream customer or distribution point.",
  primaryKeyPropertyApiName: "shipmentId",
  titlePropertyApiName: "shipmentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    shipmentId: str(),
    destinationRegion: str(),
    totalWeightKg: dbl(),
    isDispatched: bool(),
    dispatchedTimestamp: ts(),
    carrierName: str(),
    batchId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable, append-only record of every Governor decision or operator action, ensuring full traceability of foundry operations.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    actionType: str(),
    actorIdentity: str(),
    effectMode: str(),
    recordedTimestamp: ts(),
    governorCheckPassed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMoldTooling = defineObject({
  apiName: "MoldTooling",
  displayName: "Mold Tooling",
  pluralDisplayName: "Mold Toolings",
  description: "A sand or permanent mold used in the pouring stage of the casting process, tracked through its service life.",
  primaryKeyPropertyApiName: "moldId",
  titlePropertyApiName: "moldId",
  implementsInterfaces: interfaceMapping,
  properties: {
    moldId: str(),
    moldType: str(),
    pourCount: int(),
    lastInspectionDate: ts(),
    isRetired: bool(),
    cavityCount: int(),
    batchId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkBatchContainsMoldTooling = defineLink({
  apiName: "batchContainsMoldTooling",
  one: {
    object: objProductionBatch,
    metadata: {
      apiName: "moldToolings",
      displayName: "moldToolings",
      pluralDisplayName: "moldToolings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMoldTooling,
    metadata: {
      apiName: "productionBatches",
      displayName: "productionBatches",
      pluralDisplayName: "productionBatches",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "batchId",
});

export const linkBatchShippedViaOrder = defineLink({
  apiName: "batchShippedViaOrder",
  one: {
    object: objProductionBatch,
    metadata: {
      apiName: "shipmentOrders",
      displayName: "shipmentOrders",
      pluralDisplayName: "shipmentOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objShipmentOrder,
    metadata: {
      apiName: "productionBatches",
      displayName: "productionBatches",
      pluralDisplayName: "productionBatches",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "batchId",
});

export const linkFurnaceMaintenanceAffectsBatch = defineLink({
  apiName: "furnaceMaintenanceAffectsBatch",
  one: {
    object: objFurnaceMaintenanceRecord,
    metadata: {
      apiName: "affectedBatches",
      displayName: "affectedBatches",
      pluralDisplayName: "affectedBatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductionBatch,
    metadata: {
      apiName: "maintenanceRecords",
      displayName: "maintenanceRecords",
      pluralDisplayName: "maintenanceRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "maintenanceId",
});

export const linkSafetyConcernFlaggedOnBatch = defineLink({
  apiName: "safetyConcernFlaggedOnBatch",
  one: {
    object: objSafetyConcern,
    metadata: {
      apiName: "flaggedBatches",
      displayName: "flaggedBatches",
      pluralDisplayName: "flaggedBatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductionBatch,
    metadata: {
      apiName: "safetyConcerns",
      displayName: "safetyConcerns",
      pluralDisplayName: "safetyConcerns",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "concernId",
});

export const linkAuditEntryCoversAction = defineLink({
  apiName: "auditEntryCoversAction",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "coveredBatches",
      displayName: "coveredBatches",
      pluralDisplayName: "coveredBatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductionBatch,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entryId",
});

export const actionLogProductionBatch = defineCreateObjectAction({
  objectType: objProductionBatch,
  apiName: "log-production-batch",
  displayName: "Log Production Batch",
  description: "Record a new casting production batch with alloy grade, pour weight, and defect rate data. Propose-only effect; Governor validates against quality thresholds before acceptance.",
  status: "active",
  parameterConfiguration: {
    batchId: reqStr(),
    alloyGrade: reqStr(),
    pourWeightKg: reqDbl(),
    defectRatePercent: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleFurnaceMaintenance = defineCreateObjectAction({
  objectType: objFurnaceMaintenanceRecord,
  apiName: "schedule-furnace-maintenance",
  displayName: "Schedule Furnace Maintenance",
  description: "Create or update a maintenance schedule for a melting furnace, cupola, or induction unit. Governor checks for overlap with active production batches.",
  status: "active",
  parameterConfiguration: {
    maintenanceId: reqStr(),
    furnaceType: reqStr(),
    scheduledDate: reqTs(),
    completedDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagSafetyConcern = defineCreateObjectAction({
  objectType: objSafetyConcern,
  apiName: "flag-safety-concern",
  displayName: "Flag Safety Concern",
  description: "Raise a safety concern on the foundry floor with severity level and location zone. Governor escalates critical concerns and notifies the plant operator.",
  status: "active",
  parameterConfiguration: {
    concernId: reqStr(),
    severityLevel: reqInt(),
    locationZone: reqStr(),
    isResolved: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCoordinateShipment = defineCreateObjectAction({
  objectType: objShipmentOrder,
  apiName: "coordinate-shipment",
  displayName: "Coordinate Shipment",
  description: "Initiate or update an outbound casting shipment order linking completed production batches to a destination region and carrier.",
  status: "active",
  parameterConfiguration: {
    shipmentId: reqStr(),
    destinationRegion: reqStr(),
    totalWeightKg: reqDbl(),
    isDispatched: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRetireMoldTooling = defineCreateObjectAction({
  objectType: objMoldTooling,
  apiName: "retire-mold-tooling",
  displayName: "Retire Mold Tooling",
  description: "Mark a sand or permanent mold as retired from service after reaching its pour-count limit or failing inspection.",
  status: "active",
  parameterConfiguration: {
    moldId: reqStr(),
    moldType: reqStr(),
    pourCount: reqInt(),
    lastInspectionDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-entry",
  displayName: "Append Audit Entry",
  description: "Append an immutable entry to the audit ledger recording the actor, action type, effect mode, and Governor check outcome.",
  status: "active",
  parameterConfiguration: {
    entryId: reqStr(),
    actionType: reqStr(),
    actorIdentity: reqStr(),
    effectMode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
