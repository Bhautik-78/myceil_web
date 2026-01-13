import { RequestContext } from "@/types";

export interface SnapshotEnvironment {
    environmentName: string;
    displayText: string;
}

export interface ConversionMapping {
    conversionMapping: string;
    displayText: string;
    sourceEnvironmentType: string;
    sourceRootDataset: string;
    targetEnvironmentType: string;
    targetRootDataset: string;
    sourceSnapshotProfile: string;
}

export interface TargetPipelineEnv {
    pipelineId: string;
    pipelineEnvId: string;
    displayText: string;
}

export interface SnapshotInitResponse {
    type: string;
    allowMaintain: boolean;
    duplicationRequest: boolean;
    requestContext: RequestContext;
    uiMessages: any[];
    coalescePreconditions: string;
    conversionMappingsListWork: ConversionMapping[];
    dataset: string;
    datasetInfoListWork: DatasetInfo[];
    environmentListWork: SnapshotEnvironment[];
    ignoreProfileFilters: string;
    keyValueInput: KeyValueInputField[];
    lookupFieldCompositeMap: any[];
    lookupValueListWork: any[];
    maxRows: number;
    numberOfThreads: number;
    replicateSnapshotId: any[];
    replicationCount: number;
    sampleSize: number;
    serverList: string[];
    targetPipelineEnvListWork: TargetPipelineEnv[];
    transactionType: string;
}

export interface DatasetInfo {
    datasetCode: string;
    description: string;
    primaryTableName: string;
    keyFields: string[];
    tableList: string[];
    lookupFields: string[];
    preconditionInfo: any[];
    snapshotInfo: any[];
}

export interface KeyValueInputField {
    fieldName: string;
    fieldValue: string;
}

export interface AutoCompleteResult {
    id: string;
    label: string;
    value: string;
}

export interface AutoCompleteResponse {
    type: string;
    results: AutoCompleteResult[];
}

export interface LookupValue {
    val: string;
    displayText: string;
}

export interface LookupResponse {
    type: string;
    lookupValueListWork: LookupValue[];
    lookupColumnName: string;
    lookupTableName: string;
}

export interface SnapshotState {
    environments: SnapshotEnvironment[];
    profiles: ConversionMapping[];
    targetPipelines: TargetPipelineEnv[];
    currentStep: number;
    loading: boolean;
    error: string | null;
    
    // Form State
    sourceEnvironment: string;
    selectedDataset: AutoCompleteResult | null;
    selectedProfile: string;
    
    // Step 2 State
    datasetInfo: DatasetInfo | null;
    keyValueInputs: KeyValueInputField[];
    lookupResults: LookupValue[];
    lookupLoading: boolean;
    
    // Dataset Search State
    searching: boolean;
    searchResults: AutoCompleteResult[];
    
    // Step 3 State
    threads: number;
    maxResults: number;
    autoDeployTarget: string;
    scheduleDate: string;
    batchServer: string;
    predecessorJob: string;
}
