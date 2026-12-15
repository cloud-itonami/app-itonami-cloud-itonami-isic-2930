import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace screenProcessCapability {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    cpkValue: {
      displayName: 'CpkValue';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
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
    isWithinSpec: {
      displayName: 'IsWithinSpec';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    measuredAt: {
      displayName: 'MeasuredAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    ppkValue: {
      displayName: 'PpkValue';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    processStep: {
      displayName: 'ProcessStep';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Record Cpk/Ppk measurements for a process step and flag whether the lot passes defect screening.
   */
  export interface Params {
    readonly cpkValue: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isWithinSpec?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly measuredAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ppkValue: ActionParam.PrimitiveType<'double'>;

    readonly processStep: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record Cpk/Ppk measurements for a process step and flag whether the lot passes defect screening.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: screenProcessCapability.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<screenProcessCapability.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record Cpk/Ppk measurements for a process step and flag whether the lot passes defect screening.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} cpkValue
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isWithinSpec]
 * @param {ActionParam.PrimitiveType<"timestamp">} [measuredAt]
 * @param {ActionParam.PrimitiveType<"double">} ppkValue
 * @param {ActionParam.PrimitiveType<"string">} processStep
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface screenProcessCapability extends ActionDefinition<screenProcessCapability.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'screenProcessCapability';
    description: 'Record Cpk/Ppk measurements for a process step and flag whether the lot passes defect screening.';
    displayName: 'Screen Process Capability';
    modifiedEntities: {
      ProcessCapabilityRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: screenProcessCapability.ParamsDefinition;
    rid: 'ri.action.screen-process-capability';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'screen-process-capability';

    signatures: screenProcessCapability.Signatures;
  };
  apiName: 'screenProcessCapability';
  type: 'action';
  unsanitizedApiName: 'screen-process-capability';
  osdkMetadata: typeof $osdkMetadata;
}

export const screenProcessCapability: screenProcessCapability = {
  apiName: 'screenProcessCapability',
  type: 'action',
  unsanitizedApiName: 'screen-process-capability',
  osdkMetadata: $osdkMetadata,
};
