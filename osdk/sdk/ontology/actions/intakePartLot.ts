import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace intakePartLot {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    intakeTimestamp: {
      displayName: 'IntakeTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    isDefective: {
      displayName: 'IsDefective';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lotCode: {
      displayName: 'LotCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    partNumber: {
      displayName: 'PartNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    quantity: {
      displayName: 'Quantity';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    shipmentTimestamp: {
      displayName: 'ShipmentTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
  };

  /**
   * Register a new part lot into the manufacturing pipeline, recording lot code, part number, quantity, and intake timestamp.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly intakeTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly isDefective?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lotCode: ActionParam.PrimitiveType<'string'>;

    readonly partNumber: ActionParam.PrimitiveType<'string'>;

    readonly quantity: ActionParam.PrimitiveType<'integer'>;

    readonly shipmentTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register a new part lot into the manufacturing pipeline, recording lot code, part number, quantity, and intake timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: intakePartLot.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<intakePartLot.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Register a new part lot into the manufacturing pipeline, recording lot code, part number, quantity, and intake timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [intakeTimestamp]
 * @param {ActionParam.PrimitiveType<"boolean">} [isDefective]
 * @param {ActionParam.PrimitiveType<"string">} lotCode
 * @param {ActionParam.PrimitiveType<"string">} partNumber
 * @param {ActionParam.PrimitiveType<"integer">} quantity
 * @param {ActionParam.PrimitiveType<"timestamp">} [shipmentTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface intakePartLot extends ActionDefinition<intakePartLot.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'intakePartLot';
    description: 'Register a new part lot into the manufacturing pipeline, recording lot code, part number, quantity, and intake timestamp.';
    displayName: 'Intake Part Lot';
    modifiedEntities: {
      PartLot: {
        created: true;
        modified: false;
      };
    };
    parameters: intakePartLot.ParamsDefinition;
    rid: 'ri.action.intake-part-lot';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'intake-part-lot';

    signatures: intakePartLot.Signatures;
  };
  apiName: 'intakePartLot';
  type: 'action';
  unsanitizedApiName: 'intake-part-lot';
  osdkMetadata: typeof $osdkMetadata;
}

export const intakePartLot: intakePartLot = {
  apiName: 'intakePartLot',
  type: 'action',
  unsanitizedApiName: 'intake-part-lot',
  osdkMetadata: $osdkMetadata,
};
