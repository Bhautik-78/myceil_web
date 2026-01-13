import { Badge } from "@/components/ui/badge";
import { PackageStatus, WorkflowStatus } from "@/types";
import { cn } from "@/lib/utils";
import { PACKAGE_STATUS, WORKFLOW_STATUS } from "@/lib/constants";

interface StatusBadgeProps {
    status: PackageStatus;
}

export function PackageStatusBadge({ status }: StatusBadgeProps) {
    
    const STATUS_STYLES: Record<string, string> = {
        [PACKAGE_STATUS.SEALED.toUpperCase()]: "bg-pkg-sealed hover:bg-pkg-sealed/90",
        [PACKAGE_STATUS.NEW.toUpperCase()]: "bg-pkg-new hover:bg-pkg-new/90",
        [PACKAGE_STATUS.PENDING.toUpperCase()]: "bg-pkg-pending hover:bg-pkg-pending/90",
        [PACKAGE_STATUS.ARCHIVED.toUpperCase()]: "bg-pkg-archived hover:bg-pkg-archived/90",
        [PACKAGE_STATUS.DEPLOYED.toUpperCase()]: "bg-pkg-deployed hover:bg-pkg-deployed/90",
    };
    const normalizedStatus = status?.toUpperCase();
    const styleClasses = STATUS_STYLES[normalizedStatus] || "";


    return (
        <Badge
            className={cn(
                "px-3 py-0.5 font-medium rounded-full whitespace-nowrap text-white border-transparent",
                styleClasses
            )}
        >
            {status}
        </Badge>
    );
}

interface WorkflowStatusTextProps {
    status: WorkflowStatus;
}

export function WorkflowStatusText({ status }: WorkflowStatusTextProps) {
    const variants: Record<WorkflowStatus, string> = {
        [WORKFLOW_STATUS.APPROVED]: "bg-wrk-approved text-status-success border-transparent hover:bg-wrk-approved/90",
        [WORKFLOW_STATUS.SUBMITTED_FOR_REVIEW]:
            "bg-wrk-under-review text-status-warning border-transparent hover:bg-wrk-under-review/90",
        [WORKFLOW_STATUS.REJECTED]: "bg-wrk-rejected text-status-error border-transparent hover:bg-wrk-rejected/90",
        [WORKFLOW_STATUS[""]]: "bg-transparent",
    };

    if (status === "") {
        return null;
    }

    return (
        <Badge
            className={cn(
                "px-3 py-0.5 font-medium rounded-full whitespace-nowrap",
                variants[status]
            )}
        >
            {status}
        </Badge>
    );
}
