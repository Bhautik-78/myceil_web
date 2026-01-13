"use client";

import { RawPackage } from "@/app/(dashboard)/workflow/package/types";
import { PackageStatusBadge } from "@/app/(dashboard)/workflow/package/components/status-ui";
import { PackageStatus } from "@/types";
import { Monitor, FileText, Calendar, LucideIcon, CircleDashed } from "lucide-react";
import { cn } from "@/lib/utils";

interface PackageQuickInfoProps {
    packageData: RawPackage;
}

interface InfoItemProps {
    icon: LucideIcon;
    label: string;
    value: React.ReactNode;
    iconClassName?: string;
}

function InfoItem({ icon: Icon, label, value, iconClassName }: InfoItemProps) {
    return (
        <div className="flex items-center gap-2">
            <Icon className={cn("h-4 w-4 text-muted-foreground", iconClassName)} />
            <span className="text-sm font-medium text-muted-foreground">{label}</span>
            <div className="text-sm font-semibold border-none ml-1">
                {value}
            </div>
        </div>
    );
}

export function PackageQuickInfo({ packageData }: PackageQuickInfoProps) {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4">
            <InfoItem 
                icon={CircleDashed} 
                label="Workflow Status" 
                value={packageData.workflowStatus ? <PackageStatusBadge status={packageData.workflowStatus as PackageStatus} /> : ""} 
            />
            <InfoItem 
                icon={Monitor} 
                label="Master Release" 
                value={"N/A"} 
            />
            <InfoItem 
                icon={FileText} 
                label="Package" 
                value={packageData.masterPackageId} 
            />
            <InfoItem 
                icon={Calendar} 
                label="Date Created" 
                value={packageData.creationDateFormatted} 
            />
        </div>
    );
}
