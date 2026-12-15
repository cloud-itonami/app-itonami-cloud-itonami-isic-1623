import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerEquipment {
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
    equipmentId: {
      displayName: 'EquipmentId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    equipmentName: {
      displayName: 'EquipmentName';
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
    installDate: {
      displayName: 'InstallDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    lastInspection: {
      displayName: 'LastInspection';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    lineType: {
      displayName: 'LineType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    operational: {
      displayName: 'Operational';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Register a new cutting or assembly-line equipment entry in the plant equipment registry.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly equipmentId: ActionParam.PrimitiveType<'string'>;

    readonly equipmentName: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly installDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly lastInspection?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly lineType: ActionParam.PrimitiveType<'string'>;

    readonly operational?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register a new cutting or assembly-line equipment entry in the plant equipment registry.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerEquipment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerEquipment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Register a new cutting or assembly-line equipment entry in the plant equipment registry.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} equipmentId
 * @param {ActionParam.PrimitiveType<"string">} equipmentName
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} installDate
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastInspection]
 * @param {ActionParam.PrimitiveType<"string">} lineType
 * @param {ActionParam.PrimitiveType<"boolean">} [operational]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerEquipment extends ActionDefinition<registerEquipment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerEquipment';
    description: 'Register a new cutting or assembly-line equipment entry in the plant equipment registry.';
    displayName: 'Register Equipment';
    modifiedEntities: {
      EquipmentRegistry: {
        created: true;
        modified: false;
      };
    };
    parameters: registerEquipment.ParamsDefinition;
    rid: 'ri.action.register-equipment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-equipment';

    signatures: registerEquipment.Signatures;
  };
  apiName: 'registerEquipment';
  type: 'action';
  unsanitizedApiName: 'register-equipment';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerEquipment: registerEquipment = {
  apiName: 'registerEquipment',
  type: 'action',
  unsanitizedApiName: 'register-equipment',
  osdkMetadata: $osdkMetadata,
};
