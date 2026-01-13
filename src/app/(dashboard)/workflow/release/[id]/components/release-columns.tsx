"use client";

import { ColumnDef } from "@tanstack/react-table";
import { Link } from "@tanstack/react-router";
import { PackageInRelease, ScheduleItem, ReleaseWarning, ReconciliationItem } from "../../types";
import { ReleaseStatusBadge } from "../../components/status-badge";
import { Calendar, AlertCircle } from "lucide-react";

import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { X, Check } from "lucide-react";

export const packageColumns: ColumnDef<PackageInRelease>[] = [
    {
        id: "select",
        header: ({ table }) => (
            <Checkbox
                checked={table.getIsAllPageRowsSelected() || (table.getIsSomePageRowsSelected() && "indeterminate")}
                onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
                aria-label="Select all"
                className="translate-y-[2px]"
            />
        ),
        cell: ({ row }) => (
            <Checkbox
                checked={row.getIsSelected()}
                onCheckedChange={(value) => row.toggleSelected(!!value)}
                aria-label="Select row"
                className="translate-y-[2px]"
            />
        ),
        enableSorting: false,
        enableHiding: false,
    },
    {
        accessorKey: "sequence",
        header: "Deploy Seq",
        cell: ({ row }) => (
            <div className="w-16">
                <Input 
                    value={row.original.sequence} 
                    className="h-8 text-center bg-card border-border"
                    readOnly
                />
            </div>
        ),
    },
    {
        accessorKey: "masterPackageId",
        header: "Package Name",
        cell: ({ row }) => (
            <div className="flex flex-col gap-0.5">
                <span className="font-bold text-status-success text-[13px]">{row.original.masterPackageId}</span>
                <span className="text-xs text-muted-foreground">{row.original.packageDescription}</span>
            </div>
        ),
    },
    {
        accessorKey: "packageStatus",
        header: "Approved?",
        cell: ({ row }) => (
            <div className="flex justify-center">
                {row.original.packageStatus === 'APPROVED' ? (
                    <Check className="h-4 w-4 text-status-success" />
                ) : (
                    <X className="h-4 w-4 text-foreground/70 font-bold" />
                )}
            </div>
        ),
    },
    {
        accessorKey: "verificationEligible",
        header: "Verifiable?",
        cell: ({ row }) => (
            <div className="flex justify-center">
                {row.original.verificationEligible ? (
                    <Check className="h-4 w-4 text-status-success" />
                ) : (
                    <X className="h-4 w-4 text-foreground/70 font-bold" />
                )}
            </div>
        ),
    },
    {
        accessorKey: "validationStatus",
        header: "Validation Status?",
        cell: ({ row }) => <span className="text-xs">{(row.original as any).validationStatus || 'Not Requested'}</span>,
    },
    {
        accessorKey: "verifiedFlag",
        header: "Verified?",
        cell: ({ row }) => (
            <div className="flex justify-center">
                {row.original.verifiedFlag === 'Y' ? (
                    <Check className="h-4 w-4 text-status-success" />
                ) : (
                    row.original.verifiedFlag === 'N' ? null : null
                )}
            </div>
        ),
    },
];

export const buildColumns: ColumnDef<any>[] = [
    {
        accessorKey: "buildDateTime",
        header: "Build Date/Time",
        cell: ({ row }) => (
            <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <span>{row.original.buildDateTimeFormatted || row.original.buildDateTime}</span>
            </div>
        ),
    },
    {
        accessorKey: "buildTagName",
        header: "Build Tag Name",
        cell: ({ row }) => <span className="font-mono">{row.original.buildTagName}</span>,
    },
    {
        accessorKey: "applicationType",
        header: "Application Type",
    },
    {
        accessorKey: "linkedPackages",
        header: "Linked Packages",
        cell: ({ row }) => <span>{row.original.linkedPackages?.join(", ") || "-"}</span>,
    },
];

export const logColumns: ColumnDef<any>[] = [
    {
        accessorKey: "logCreationDateFormatted",
        header: "Date/Time",
        cell: ({ row }) => <span className="text-xs text-muted-foreground">{row.original.logCreationDateFormatted}</span>,
    },
    {
        accessorKey: "logType",
        header: "Type",
        cell: ({ row }) => <span className="font-medium">{row.original.logType}</span>,
    },
    {
        accessorKey: "logEntity",
        header: "Entity",
        cell: ({ row }) => <span className="text-xs px-1.5 py-0.5 rounded-full bg-muted text-muted-foreground">{row.original.logEntity}</span>,
    },
    {
        accessorKey: "logMessage",
        header: "Message",
        cell: ({ row }) => <p className="text-sm truncate max-w-md">{row.original.logMessage}</p>,
    },
    {
        accessorKey: "logUserName",
        header: "User",
    },
];

export const scheduleColumns: ColumnDef<ScheduleItem>[] = [
    {
        accessorKey: "targetDefinition",
        header: "Target Definition",
    },
    {
        accessorKey: "scheduleDateTime",
        header: "Schedule Date/Time",
    },
    {
        accessorKey: "actualDateTime",
        header: "Actual Date/Time",
        cell: ({ row }) => <span>{row.original.actualDateTime || "-"}</span>,
    },
    {
        accessorKey: "actualUserId",
        header: "User",
        cell: ({ row }) => <span>{row.original.actualUserId || "-"}</span>,
    },
];

export const warningColumns: ColumnDef<ReleaseWarning>[] = [
    {
        accessorKey: "entityId",
        header: "Entity",
        cell: ({ row }) => <span className="font-medium">{row.original.entityId}</span>,
    },
    {
        accessorKey: "infoString",
        header: "Message",
        cell: ({ row }) => <p className="text-sm">{row.original.infoString}</p>,
    },
];

export const reconciliationColumns: ColumnDef<ReconciliationItem>[] = [
    {
        accessorKey: "dataset",
        header: "Dataset",
    },
    {
        accessorKey: "table",
        header: "Table",
        cell: ({ row }) => <span className="font-mono text-xs">{row.original.table}</span>,
    },
    {
        accessorKey: "matched",
        header: () => <div className="text-right">Matched</div>,
        cell: ({ row }) => <div className="text-right">{row.original.matched}</div>,
    },
    {
        accessorKey: "added",
        header: () => <div className="text-right">To Be Added</div>,
        cell: ({ row }) => <div className="text-right text-status-success">{row.original.added}</div>,
    },
    {
        accessorKey: "deleted",
        header: () => <div className="text-right">To Be Deleted</div>,
        cell: ({ row }) => <div className="text-right text-status-error">{row.original.deleted}</div>,
    },
    {
        accessorKey: "updated",
        header: () => <div className="text-right">To Be Updated</div>,
        cell: ({ row }) => <div className="text-right text-status-warning">{row.original.updated}</div>,
    },
    {
        accessorKey: "totalChanges",
        header: () => <div className="text-right">Total Changes</div>,
        cell: ({ row }) => {
            const total = (row.original.added || 0) + (row.original.updated || 0) + (row.original.deleted || 0);
            return <div className="text-right font-bold">{total}</div>;
        },
    },
];

export const restoreColumns: ColumnDef<any>[] = [
    {
        accessorKey: "releaseId",
        header: "Release Id",
        cell: ({ row }) => <span className="font-mono">{row.original.releaseId}</span>,
    },
    {
        accessorKey: "masterReleaseId",
        header: "Name",
        cell: ({ row }) => <span className="font-medium">{row.original.masterReleaseId}</span>,
    },
    {
        accessorKey: "description",
        header: "Description",
    }
];
export const releaseSearchColumns: ColumnDef<any>[] = [
    {
        accessorKey: "releaseId",
        header: "Release Id",
        cell: ({ row }) => <span className="font-mono text-xs">{row.original.releaseId}</span>,
    },
    {
        accessorKey: "masterReleaseId",
        header: "Name",
        cell: ({ row }) => (
            <Link 
                to="/workflow/release/$id" 
                params={{ id: row.original.releaseId }}
                className="text-xs text-primary hover:underline hover:text-primary/80 transition-colors"
            >
                {row.original.masterReleaseId}
            </Link>
        ),
    },
    
    {
        accessorKey: "status",
        header: "Status",
        cell: ({ row }) => <ReleaseStatusBadge status={row.original.status} />,
    },
    {
        accessorKey: "streamId",
        header: "Pipeline Env",
        cell: ({ row }) => <span className="text-xs">{row.original.streamId}</span>,
    },
    {
        accessorKey: "creationDateFormatted",
        header: "Created On",
        cell: ({ row }) => <span className="text-xs whitespace-nowrap">{row.original.creationDateFormatted}</span>,
    },
    
    
];
