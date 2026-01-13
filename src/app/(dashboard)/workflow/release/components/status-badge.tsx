import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface ReleaseStatusBadgeProps {
    status: string;
}

export function ReleaseStatusBadge({ status }: ReleaseStatusBadgeProps) {
    const statusConfig: Record<string, { label: string; className: string }> = {
        PENDING: {
            label: "Pending",
            className: "bg-pkg-pending text-white"
        },
        DEPLOYED: {
            label: "Deployed",
            className: "bg-pkg-deployed text-white"
        },
        CANCELLED: {
            label: "Cancelled",
            className: "bg-pkg-cancelled text-white"
        },
        IN_PROGRESS: {
            label: "In Progress",
            className: "bg-status-info text-white"
        }
    };

    const config = statusConfig[status] || {
        label: status,
        className: "bg-status-neutral text-white"
    };

    return (
        <Badge className={cn("font-medium", config.className)}>
            {config.label}
        </Badge>
    );
}
