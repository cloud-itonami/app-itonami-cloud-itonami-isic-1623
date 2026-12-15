import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logProductionBatch {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    batchId: {
      displayName: 'BatchId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    containerType: {
      displayName: 'ContainerType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dimensionalSpec: {
      displayName: 'DimensionalSpec';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entryId: {
      displayName: 'EntryId';
      multiplicity: false;
      nullable: true;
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
    loggedAt: {
      displayName: 'LoggedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    outputQuality: {
      displayName: 'OutputQuality';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    shipmentId: {
      displayName: 'ShipmentId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    unitCount: {
      displayName: 'UnitCount';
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
   * Log dimensional-spec and output-quality data for a crate, pallet, or barrel/cask production batch.
   */
  export interface Params {
    readonly batchId: ActionParam.PrimitiveType<'string'>;

    readonly containerType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dimensionalSpec: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entryId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly loggedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly outputQuality?: ActionParam.PrimitiveType<'string'> | null;

    readonly shipmentId?: ActionParam.PrimitiveType<'string'> | null;

    readonly unitCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Log dimensional-spec and output-quality data for a crate, pallet, or barrel/cask production batch.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logProductionBatch.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logProductionBatch.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Log dimensional-spec and output-quality data for a crate, pallet, or barrel/cask production batch.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} batchId
 * @param {ActionParam.PrimitiveType<"string">} containerType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} dimensionalSpec
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entryId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [loggedAt]
 * @param {ActionParam.PrimitiveType<"string">} [outputQuality]
 * @param {ActionParam.PrimitiveType<"string">} [shipmentId]
 * @param {ActionParam.PrimitiveType<"integer">} unitCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface logProductionBatch extends ActionDefinition<logProductionBatch.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logProductionBatch';
    description: 'Log dimensional-spec and output-quality data for a crate, pallet, or barrel/cask production batch.';
    displayName: 'Log Production Batch';
    modifiedEntities: {
      ProductionBatch: {
        created: true;
        modified: false;
      };
    };
    parameters: logProductionBatch.ParamsDefinition;
    rid: 'ri.action.log-production-batch';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-production-batch';

    signatures: logProductionBatch.Signatures;
  };
  apiName: 'logProductionBatch';
  type: 'action';
  unsanitizedApiName: 'log-production-batch';
  osdkMetadata: typeof $osdkMetadata;
}

export const logProductionBatch: logProductionBatch = {
  apiName: 'logProductionBatch',
  type: 'action',
  unsanitizedApiName: 'log-production-batch',
  osdkMetadata: $osdkMetadata,
};
