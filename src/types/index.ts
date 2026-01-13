import { PACKAGE_STATUS, WORKFLOW_STATUS } from "@/lib/constants";

export type PackageStatus = typeof PACKAGE_STATUS[keyof typeof PACKAGE_STATUS];
export type WorkflowStatus = typeof WORKFLOW_STATUS[keyof typeof WORKFLOW_STATUS];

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