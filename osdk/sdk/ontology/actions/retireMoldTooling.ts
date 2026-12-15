import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace retireMoldTooling {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    batchId: {
      displayName: 'BatchId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    cavityCount: {
      displayName: 'CavityCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    isRetired: {
      displayName: 'IsRetired';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastInspectionDate: {
      displayName: 'LastInspectionDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    moldId: {
      displayName: 'MoldId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    moldType: {
      displayName: 'MoldType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    pourCount: {
      displayName: 'PourCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Mark a sand or permanent mold as retired from service after reaching its pour-count limit or failing inspection.
   */
  export interface Params {
    readonly batchId?: ActionParam.PrimitiveType<'string'> | null;

    readonly cavityCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isRetired?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastInspectionDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly moldId: ActionParam.PrimitiveType<'string'>;

    readonly moldType: ActionParam.PrimitiveType<'string'>;

    readonly pourCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark a sand or permanent mold as retired from service after reaching its pour-count limit or failing inspection.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: retireMoldTooling.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<retireMoldTooling.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark a sand or permanent mold as retired from service after reaching its pour-count limit or failing inspection.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [batchId]
 * @param {ActionParam.PrimitiveType<"integer">} [cavityCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isRetired]
 * @param {ActionParam.PrimitiveType<"timestamp">} lastInspectionDate
 * @param {ActionParam.PrimitiveType<"string">} moldId
 * @param {ActionParam.PrimitiveType<"string">} moldType
 * @param {ActionParam.PrimitiveType<"integer">} pourCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface retireMoldTooling extends ActionDefinition<retireMoldTooling.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'retireMoldTooling';
    description: 'Mark a sand or permanent mold as retired from service after reaching its pour-count limit or failing inspection.';
    displayName: 'Retire Mold Tooling';
    modifiedEntities: {
      MoldTooling: {
        created: true;
        modified: false;
      };
    };
    parameters: retireMoldTooling.ParamsDefinition;
    rid: 'ri.action.retire-mold-tooling';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'retire-mold-tooling';

    signatures: retireMoldTooling.Signatures;
  };
  apiName: 'retireMoldTooling';
  type: 'action';
  unsanitizedApiName: 'retire-mold-tooling';
  osdkMetadata: typeof $osdkMetadata;
}

export const retireMoldTooling: retireMoldTooling = {
  apiName: 'retireMoldTooling',
  type: 'action',
  unsanitizedApiName: 'retire-mold-tooling',
  osdkMetadata: $osdkMetadata,
};
