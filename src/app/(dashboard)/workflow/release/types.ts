export interface RequestContext {
    batch: boolean;
    batchJobId: string;
    batchJobTotalThreads: number;
    batchJobType: string;
    contextUser: string;
    debugMode: boolean;
    environmentTypeMode: string;
    threadNumber: number;
}

export interface PipelineBean {
    id: string;
    displayText: string;
    colorPref: string;
}

export interface PackageInRelease {
    packageId: string;
    packageStatus: string;
    packageRequestor: string;
    masterPackageId: string;
    snapshotCount: number;
    verifiedFlag: string;
    isProposedOnly: string;
    deploymentEligible: boolean;
    verificationEligible: boolean;
    errorStatus: boolean;
    sequence: number;
    packageDescription: string;
    infoString: string;
    isSelected?: string;
    rowAction?: string;
}

export interface ScheduleItem {
    targetDefinition: string;
    scheduleDateTime: string;
    scheduleDateInput: string;
    actualDateTime?: string;
    actualUserId?: string;
}

export interface ReleaseWarning {
    infoString: string;
    entityId: string;
}

export interface ReconciliationItem {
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
    totalChanges?: number;
}

export interface CompareLog {
    reconId: string;
    status: string;
    target: string;
    formattedDate: string;
    deltas: number;
    missingSource: number;
    missingTarget: number;
    batchJobId: string;
}

export interface CompareJob {
    batchJobId: string;
    compareTarget: string;
    dateCompared: string;
    packageId: string;
}

export interface Release {
    releaseId: string;
    masterReleaseId: string;
    status: string;
    creationDateFormatted: string;
    description: string;
    buildLogExists: boolean;
    deploymentToStreamEligible: boolean;
    productionTarget: boolean;
    verifiedPackageCount: number;
    totalPackageCount: number;
    errPackageCount: number;
    packages: PackageInRelease[];
    logGroups: any[];
    builds: any[];
    warnings: ReleaseWarning[];
    schedule: ScheduleItem[];
    compareJobs: CompareJob[];
    restoreReleases: any[];
    reconciliations: ReconciliationItem[];
    compareLogs: CompareLog[];
    isSelected?: boolean;
    streamId: string;
    requestor: string;
    pipelineInfoString: string;
    rowAction?: string;
}

export interface StreamWork {
    streamId: string;
    displayText: string;
    predecessorStream?: string;
    projectStreamId: string;
    conflictReview: boolean;
    infoString: string;
    releases: Release[];
}

export interface ReleaseMaintenanceBean {
    type: string;
    allowMaintain: boolean;
    duplicationRequest: boolean;
    mainRecordKey?: string;
    requestContext: RequestContext;
    uiMessages: any[];
    allowVerify: boolean;
    buildEnabled: boolean;
    buildEnvironmentListWork: any[];
    compareLogs: any[];
    currentPipelineBean: PipelineBean;
    deferAutoDeployOnBuild: boolean;
    environmentListWork: any[];
    numberOfThreads: number;
    pipelineIdFilter: string;
    pipelineMaxReleaseDisplayFilter: number;
    pullPackageOption: string;
    releases: Release[];
    stopOnErrorFlag: boolean;
    streamListWork: StreamWork[];
    synchronousBuildRequest: boolean;
    transactionType: string;
    userFunctions: any[];
}

export interface ConsolidateReleasePayload {
    newReleaseName: string;
    targetStream: string;
    selectedReleaseIds: string[];
}
