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

export const objPartLot = defineObject({
  apiName: "PartLot",
  displayName: "Part Lot",
  pluralDisplayName: "Part Lots",
  description: "A single production lot of auto-parts components received or shipped by the plant.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    lotCode: str(),
    partNumber: str(),
    quantity: int(),
    intakeTimestamp: ts(),
    shipmentTimestamp: ts(),
    isDefective: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPpapEvidence = defineObject({
  apiName: "PpapEvidence",
  displayName: "PPAP Evidence Record",
  pluralDisplayName: "PPAP Evidence Records",
  description: "A single piece of Production Part Approval Process evidence (dimensional report, material cert, etc.) attached to a part lot.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    evidenceType: str(),
    jurisdiction: str(),
    verificationStatus: str(),
    verifiedAt: ts(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcessCapabilityRecord = defineObject({
  apiName: "ProcessCapabilityRecord",
  displayName: "Process Capability Record",
  pluralDisplayName: "Process Capability Records",
  description: "Statistical process-capability measurement (Cpk, Ppk) for a manufacturing step on a part lot.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    processStep: str(),
    cpkValue: dbl(),
    ppkValue: dbl(),
    measuredAt: ts(),
    isWithinSpec: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRobotInspection = defineObject({
  apiName: "RobotInspection",
  displayName: "Robot Inspection",
  pluralDisplayName: "Robot Inspections",
  description: "Automated robot-based dimensional, torque, or weld inspection performed on a part lot.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    inspectionType: str(),
    robotId: str(),
    toleranceDeviation: dbl(),
    inspectedAt: ts(),
    isPassed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPpapCertificate = defineObject({
  apiName: "PpapCertificate",
  displayName: "PPAP Certificate",
  pluralDisplayName: "PPAP Certificates",
  description: "Finalized Production Part Approval Process certificate issued for a part lot.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    certificateNumber: str(),
    issuedAt: ts(),
    expiryDate: ts(),
    isValid: bool(),
    issuingAuthority: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objManufacturingPhase = defineObject({
  apiName: "ManufacturingPhase",
  displayName: "Manufacturing Phase",
  pluralDisplayName: "Manufacturing Phases",
  description: "A named phase in the auto-parts manufacturing workflow (intake, screening, inspection, certification).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseName: str(),
    sequenceOrder: int(),
    startedAt: ts(),
    completedAt: ts(),
    isComplete: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkPartLotHasEvidence = defineLink({
  apiName: "partLotHasEvidence",
  one: {
    object: objPartLot,
    metadata: {
      apiName: "evidenceRecords",
      displayName: "evidenceRecords",
      pluralDisplayName: "evidenceRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPpapEvidence,
    metadata: {
      apiName: "parentLot",
      displayName: "parentLot",
      pluralDisplayName: "parentLot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPartLotHasCapability = defineLink({
  apiName: "partLotHasCapability",
  one: {
    object: objPartLot,
    metadata: {
      apiName: "capabilityRecords",
      displayName: "capabilityRecords",
      pluralDisplayName: "capabilityRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcessCapabilityRecord,
    metadata: {
      apiName: "parentLot",
      displayName: "parentLot",
      pluralDisplayName: "parentLot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPartLotHasInspection = defineLink({
  apiName: "partLotHasInspection",
  one: {
    object: objPartLot,
    metadata: {
      apiName: "inspectionRecords",
      displayName: "inspectionRecords",
      pluralDisplayName: "inspectionRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRobotInspection,
    metadata: {
      apiName: "parentLot",
      displayName: "parentLot",
      pluralDisplayName: "parentLot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPartLotHasCertificate = defineLink({
  apiName: "partLotHasCertificate",
  one: {
    object: objPartLot,
    metadata: {
      apiName: "certificates",
      displayName: "certificates",
      pluralDisplayName: "certificates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPpapCertificate,
    metadata: {
      apiName: "parentLot",
      displayName: "parentLot",
      pluralDisplayName: "parentLot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPhaseContainsLot = defineLink({
  apiName: "phaseContainsLot",
  one: {
    object: objManufacturingPhase,
    metadata: {
      apiName: "lotsInPhase",
      displayName: "lotsInPhase",
      pluralDisplayName: "lotsInPhase",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPartLot,
    metadata: {
      apiName: "parentPhase",
      displayName: "parentPhase",
      pluralDisplayName: "parentPhase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionIntakePartLot = defineCreateObjectAction({
  objectType: objPartLot,
  apiName: "intake-part-lot",
  displayName: "Intake Part Lot",
  description: "Register a new part lot into the manufacturing pipeline, recording lot code, part number, quantity, and intake timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    lotCode: reqStr(),
    partNumber: reqStr(),
    quantity: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyPpapEvidence = defineCreateObjectAction({
  objectType: objPpapEvidence,
  apiName: "verify-ppap-evidence",
  displayName: "Verify PPAP Evidence",
  description: "Mark a PPAP evidence record as verified or rejected against the jurisdiction-specific checklist.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    evidenceType: reqStr(),
    jurisdiction: reqStr(),
    verificationStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScreenProcessCapability = defineCreateObjectAction({
  objectType: objProcessCapabilityRecord,
  apiName: "screen-process-capability",
  displayName: "Screen Process Capability",
  description: "Record Cpk/Ppk measurements for a process step and flag whether the lot passes defect screening.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    processStep: reqStr(),
    cpkValue: reqDbl(),
    ppkValue: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunRobotInspection = defineCreateObjectAction({
  objectType: objRobotInspection,
  apiName: "run-robot-inspection",
  displayName: "Run Robot Inspection",
  description: "Log a robot-based dimensional, torque, or weld inspection result for a part lot.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    inspectionType: reqStr(),
    robotId: reqStr(),
    toleranceDeviation: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssuePpapCertificate = defineCreateObjectAction({
  objectType: objPpapCertificate,
  apiName: "issue-ppap-certificate",
  displayName: "Issue PPAP Certificate",
  description: "Finalize and issue a PPAP certificate for a part lot once all evidence, capability, and inspection gates are satisfied.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    certificateNumber: reqStr(),
    issuedAt: reqTs(),
    expiryDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteManufacturingPhase = defineCreateObjectAction({
  objectType: objManufacturingPhase,
  apiName: "complete-manufacturing-phase",
  displayName: "Complete Manufacturing Phase",
  description: "Mark a manufacturing phase as complete, recording the completion timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    phaseName: reqStr(),
    sequenceOrder: reqInt(),
    startedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
