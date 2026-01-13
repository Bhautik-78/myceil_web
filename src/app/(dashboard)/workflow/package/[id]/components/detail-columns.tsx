"use client";

import { ColumnDef } from "@tanstack/react-table";
import { Checkbox } from "@/components/ui/checkbox";
import { SnapshotInterface, PackageLogInterface, MigrationRequestDetailInterface, NoteInterface, RelatedReleaseInterface, ReconciliationInterface } from "../../types";
import { TableColumnHeader } from "@/components/common/table/column-header";
import { CalendarDays, File, Trash2 } from "lucide-react";

export const snapshotColumns: ColumnDef<SnapshotInterface>[] = [
    {
        id: "select",
        header: ({ table }) => (
            <Checkbox
                checked={table.getIsAllPageRowsSelected() || (table.getIsSomePageRowsSelected() && "indeterminate")}
                onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
                aria-label="Select all"
            />
        ),
        cell: ({ row }) => (
            <Checkbox
                checked={row.getIsSelected()}
                onCheckedChange={(value) => row.toggleSelected(!!value)}
                aria-label="Select row"
            />
        ),
        size: 40,
    },
    {
        id: "index",
        header: ({ column }) => <TableColumnHeader column={column} title="№" size={50} showSearch={false} />,
        cell: ({ row }) => <span className="text-muted-foreground">{row.index + 1}</span>,
        size: 50,
    },
    {
        accessorKey: "dataset",
        header: ({ column }) => <TableColumnHeader column={column} title="Dataset" />,
        cell: ({ row }) => <span className="font-bold text-foreground">{row.getValue("dataset")}</span>,
    },
    {
        accessorKey: "infoString",
        header: ({ column }) => <TableColumnHeader column={column} title="PK Info" />,
    },
    {
        accessorKey: "sourceEnv",
        header: ({ column }) => <TableColumnHeader column={column} title="Source" />,
        cell: ({ row }) => <span className="font-medium">{row.getValue("sourceEnv")}</span>,
    },
    {
        accessorKey: "datasetInfo",
        header: ({ column }) => <TableColumnHeader column={column} title="File Ref" />,
        cell: () => <span className="text-muted-foreground">-</span>,
    },
    {
        accessorKey: "cleanupOnlyFlag",
        header: ({ column }) => <TableColumnHeader column={column} title="Profile" />,
        cell: () => <span className="text-muted-foreground">-</span>,
    },
    {
        accessorKey: "creationDateFormatted",
        header: ({ column }) => <TableColumnHeader column={column} title="Extraction Date" filterIcon="calendar" />,
        cell: ({ row }) => (
            <div className="flex items-center gap-2">
                <span className="text-muted-foreground">Dec 20 2025...</span> 
            </div>
        ),
    },
    {
        id: "correlated",
        header: ({ column }) => <TableColumnHeader column={column} title="Correlated" />,
        cell: () => <span className="text-muted-foreground">-</span>,
    },
    {
        id: "review",
        header: ({ column }) => <TableColumnHeader column={column} title="Review" />,
        cell: () => <span className="text-muted-foreground">-</span>,
    },
];

export const logColumns: ColumnDef<PackageLogInterface>[] = [
    {
        accessorKey: "logSequence",
        header: ({ column }) => <TableColumnHeader column={column} title="No" />,
        cell: ({ row }) => <div className="text-center">{row.getValue("logSequence")}</div>
    },
    {
        accessorKey: "logMessage",
        header: ({ column }) => <TableColumnHeader column={column} title="Message" />,
    },
    {
        accessorKey: "logUserName",
        header: ({ column }) => <TableColumnHeader column={column} title="User" />,
    },
    {
        accessorKey: "logCreationDateFormatted",
        header: ({ column }) => <TableColumnHeader column={column} title="Date" />,
    },
];

export const migrationColumns: ColumnDef<MigrationRequestDetailInterface>[] = [
    {
        accessorKey: "requestId",
        header: ({ column }) => <TableColumnHeader column={column} title="Request ID" />,
    },
    {
        accessorKey: "targetDefinitionDisplay",
        header: ({ column }) => <TableColumnHeader column={column} title="Target" />,
    },
    {
        accessorKey: "workflowStatus",
        header: ({ column }) => <TableColumnHeader column={column} title="Status" />,
    },
    {
        accessorKey: "requestor",
        header: ({ column }) => <TableColumnHeader column={column} title="Requestor" />,
    },
    {
        accessorKey: "creationDateFormatted",
        header: ({ column }) => <TableColumnHeader column={column} title="Creation Date" />,
    },
];

export const noteColumns: ColumnDef<NoteInterface>[] = [
    {
        accessorKey: "noteCreationDateFormatted",
        header: ({ column }) => <TableColumnHeader column={column} title="Posted" />,
        cell: ({ row }) => (
            <div className="flex items-center gap-2">
                <CalendarDays className="h-4 w-4 text-muted-foreground" />
                <span>{row.getValue("noteCreationDateFormatted")}</span>
            </div>
        ),
    },
    {
        accessorKey: "noteUserName",
        header: ({ column }) => <TableColumnHeader column={column} title="User" />,
    },
    {
        accessorKey: "noteMessage",
        header: ({ column }) => <TableColumnHeader column={column} title="Message" />,
    },
    {
        accessorKey: "fileName",
        header: ({ column }) => <TableColumnHeader column={column} title="Attachment" />,
        cell: ({ row }) => (
            <div className="flex items-center gap-2">
                {row.getValue("fileName") ? (
                    <>
                        <File className="h-4 w-4 text-muted-foreground" />
                        <span className="text-primary cursor-pointer hover:underline">{row.getValue("fileName")}</span>
                    </>
                ) : (
                    <span className="text-muted-foreground">-</span>
                )}
            </div>
        ),
    },
    {
        id: "actions",
        cell: ({ row, table }) => {
            const onDelete = (table.options.meta as any)?.onDelete;
            return (
                <div className="flex justify-end">
                    <button 
                        onClick={() => onDelete?.(row.original)}
                        className="text-destructive hover:text-destructive/80 transition-colors"
                    >
                        <Trash2 className="h-4 w-4" />
                    </button>
                </div>
            );
        },
        size: 40,
    }
];

export const releaseColumns: ColumnDef<RelatedReleaseInterface>[] = [
    {
        accessorKey: "externalReleaseId",
        header: ({ column }) => <TableColumnHeader column={column} title="Release Name" showSearch={false} />,
        cell: ({ row }) => <span className="font-bold text-foreground">{row.getValue("externalReleaseId")}</span>,
    },
    {
        accessorKey: "pipelineInfoString",
        header: ({ column }) => <TableColumnHeader column={column} title="Pipeline Environment" showSearch={false} />,
        cell: ({ row }) => <span className="text-muted-foreground">{row.getValue("pipelineInfoString")}</span>,
    },
    {
        accessorKey: "dateDeployedFormatted",
        header: ({ column }) => <TableColumnHeader column={column} title="Date Deployed" showSearch={false} />,
        cell: ({ row }) => (
            <div className="flex items-center gap-2">
                <CalendarDays className="h-4 w-4 text-muted-foreground" />
                <span>{row.getValue("dateDeployedFormatted") || "Dec 20 2025, 06:45:40 AM"}</span>
            </div>
        ),
    },
    {
        accessorKey: "deployMsg",
        header: ({ column }) => <TableColumnHeader column={column} title="Deploy Msg" showSearch={false} />,
        cell: ({ row }) => <span>{row.getValue("deployMsg") || "Deploy approved configuration changes to QA environ..."}</span>,
    },
];

export const reconciliationColumns: ColumnDef<ReconciliationInterface>[] = [
    {
        id: "index",
        header: ({ column }) => <TableColumnHeader column={column} title="#" size={50} showSearch={false} />,
        cell: ({ row }) => <span className="text-muted-foreground">{row.index + 1}</span>,
        size: 50,
    },
    {
        accessorKey: "dataset",
        header: ({ column }) => <TableColumnHeader column={column} title="Dataset" showSearch={false} />,
        cell: ({ row }) => <span className="font-bold text-foreground">{row.getValue("dataset")}</span>,
    },
    {
        accessorKey: "table",
        header: ({ column }) => <TableColumnHeader column={column} title="Table" showSearch={false} />,
        cell: ({ row }) => <span className="text-muted-foreground">{row.getValue("table")}</span>,
    },
    {
        accessorKey: "matched",
        header: ({ column }) => <TableColumnHeader column={column} title="Matched" showSearch={false} />,
        cell: ({ row }) => <div className="text-center">{row.getValue("matched")}</div>,
    },
    {
        accessorKey: "added",
        header: ({ column }) => <TableColumnHeader column={column} title="Added" showSearch={false} />,
        cell: ({ row }) => <div className="text-center text-green-600">{row.getValue("added")}</div>,
    },
    {
        accessorKey: "deleted",
        header: ({ column }) => <TableColumnHeader column={column} title="Deleted" showSearch={false} />,
        cell: ({ row }) => <div className="text-center text-red-600">{row.getValue("deleted")}</div>,
    },
    {
        accessorKey: "updated",
        header: ({ column }) => <TableColumnHeader column={column} title="Updated" showSearch={false} />,
        cell: ({ row }) => <div className="text-center text-amber-500">{row.getValue("updated")}</div>,
    },
    {
        id: "total",
        header: ({ column }) => <TableColumnHeader column={column} title="Total" showSearch={false} />,
        cell: ({ row }) => {
            const data = row.original;
            const total = data.added + data.deleted + data.updated + data.matched;
            return <div className="text-center font-medium">{total}</div>;
        },
    },
];

export const classicReconciliationColumns: ColumnDef<ReconciliationInterface>[] = [
    {
        id: "index",
        header: ({ column }) => <TableColumnHeader column={column} title="#" size={50} showSearch={false} />,
        cell: ({ row }) => <span className="text-muted-foreground">{row.index + 1}</span>,
        size: 50,
    },
    {
        accessorKey: "dataset",
        header: ({ column }) => <TableColumnHeader column={column} title="Root Dataset" showSearch={true} />,
        cell: ({ row }) => <span className="font-bold text-foreground">{row.getValue("dataset")}</span>,
    },
    {
        accessorKey: "table",
        header: ({ column }) => <TableColumnHeader column={column} title="PK Info" showSearch={true} />,
        cell: ({ row }) => <span className="text-muted-foreground font-mono">{row.getValue("table")}</span>,
    },
    {
        id: "resultType",
        header: ({ column }) => <TableColumnHeader column={column} title="Result Type" showSearch={true} />,
        cell: () => <span className="text-muted-foreground">Reconciliation Result</span>,
    },
    {
        id: "deltas",
        header: ({ column }) => <TableColumnHeader column={column} title="Deltas" showSearch={true} />,
        cell: ({ row }) => {
            const data = row.original;
            const changes = data.added + data.deleted + data.updated;
            if (changes === 0) return <span className="text-muted-foreground">No records changed</span>;
            return <span className="text-foreground font-medium">{changes} records changed</span>;
        },
    },
];
