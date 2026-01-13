import { PackageStatus, WorkflowStatus } from "@/types";
import { PACKAGE_STATUS } from "@/lib/constants";
export interface Package {
    id: string;
    name: string;
    description: string;
    packageStatus: PackageStatus | string;
    workflowStatus: WorkflowStatus | string;
    dateCreated: string;
    isSelected: string;
}

export interface RawPackage {
    packageId: string;
    workflowStatus: string;
    creationDateFormatted: string;
    masterPackageId: string;
    description: string;
    status: string;
    isSelected: string;
    availableActions: any[];
    packageType?: string;
    creationDate?: string;
    totalSnapshotItems?: number;
    allowArchive?: string;
    configPackageFlag?: string;
    activeWorkflowFlag?: string;
    allowAccess?: boolean;
    userGroupsWorkList?: UserGroup[];
    snapshots?: SnapshotInterface[];
    logs?: PackageLogInterface[];
    migrationRequests?: MigrationRequestDetailInterface[];
    notes?: NoteInterface[];
    relatedReleases?: RelatedReleaseInterface[];
    reconciliations?: ReconciliationInterface[];
}

export interface NoteInterface {
    noteId?: string;
    noteMessage: string;
    noteUserName?: string;
    noteCreationDateFormatted?: string;
    fileName?: string;
    noteCreationDate?: string;
    noteData?: string;
    rowAction?: string; 
}

export interface RelatedReleaseInterface {
    releaseId: string;
    externalReleaseId: string;
    pipelineInfoString: string;
    colorPref: string;
    dateDeployedFormatted?: string;
    deployMsg?: string;
}

export interface ReconciliationInterface {
    reconId: string;
    sequence: number;
    threadNumber: number;
    target: string;
    dataset: string;
    table: string;
    formattedDate: string;
    processed: number;
    added: number;
    updated: number;
    deleted: number;
    matched: number;
}

export interface SnapshotInterface {
    snapshotId: number;
    dataset: string;
    datasetInfo: string;
    infoString: string;
    sourceEnv: string;
    creationDate: string;
    creationDateFormatted: string;
    isHierarchial: boolean;
    isNoted: boolean;
    cleanupOnlyFlag: string;
}

export interface PackageLogInterface {
    logMessage: string;
    logUserName: string;
    logSequence: number;
    logCreationDate: string;
    logCreationDateFormatted: string;
}

export interface MigrationRequestDetailInterface {
    requestId: string;
    requestor: string;
    targetDefinition: string;
    workflowStatus: string;
    workflowType: string;
    creationDateFormatted: string;
    creationDate: string;
    targetDefinitionDisplay: string;
    valStatusDisplay: string;
    valDateFormatted: string;
}

export interface PackageDetailResponse {
    type: string;
    allowMaintain: boolean;
    mainRecordKey: string;
    packages: RawPackage[];
    sourceControlListWork?: SourceControlDefinition[];
    targetDefinitionInfoListWork?: TargetDefinition[];
    userGroupWorkList?: UserGroup[];
}

export interface UserGroup {
    id: string;
    displayText: string;
}

export interface RawMigrationRequest {
    packageId: string;
    workflowStatus: string;
    requestDateFormatted: string;
    masterPackageId: string;
    description: string;
    targetDefinition: string;
    isSelected: string;
}

export interface WorkflowSummary {
    targetDefinition: string;
    workflowType: string;
    statusDescription: string;
    colorCode: string;
    iterimFlag: string;
    count: number;
    refKey: string;
    migrationRequests: RawMigrationRequest[];
    availableActions: any[];
}

export interface TargetDefinition {
    targetDefinition: string;
    targetDefinitionDisplayText: string;
}

export interface SourceControlDefinition {
    sourceControlDefinition: string;
    displayText: string;
}

export interface LandingResponse {
    type: string;
    myPackages: RawPackage[];
    workflowSummary: WorkflowSummary[];
    recentDeployments: any[];
    targetDefinitionInfoListWork: TargetDefinition[];
}

// Mappers
export const mapRawPackageToPackage = (raw: RawPackage): Package => ({
    id: raw.packageId,
    name: raw.masterPackageId,
    description: raw.description,
    packageStatus: raw.status,
    workflowStatus: raw.workflowStatus,
    dateCreated: raw.creationDateFormatted,
    isSelected: raw.isSelected,
});

export const mapMigrationToPackage = (mig: RawMigrationRequest): Package => ({
    id: mig.packageId,
    name: mig.masterPackageId,
    description: mig.description,
    packageStatus: PACKAGE_STATUS.SEALED,
    workflowStatus: mig.workflowStatus,
    dateCreated: mig.requestDateFormatted,
    isSelected: mig.isSelected,
});
