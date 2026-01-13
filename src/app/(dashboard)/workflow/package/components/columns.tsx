"use client";

import { ColumnDef } from "@tanstack/react-table";
import { Checkbox } from "@/components/ui/checkbox";
import { Package } from "@/app/(dashboard)/workflow/package/types";
import { PackageStatusBadge, WorkflowStatusText } from "@/app/(dashboard)/workflow/package/components/status-ui";
import { CalendarDays } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { TableColumnHeader } from "@/components/common/table/column-header";

export const columns: ColumnDef<Package>[] = [
    {
        id: "select",
        header: ({ table }) => (
            <Checkbox
                checked={
                    table.getIsAllPageRowsSelected() ||
                    (table.getIsSomePageRowsSelected() && "indeterminate")
                }
                onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
                aria-label="Select all"
                className="rounded-none mt-2"
            />
        ),
        cell: ({ row }) => (
            <Checkbox
                checked={row.getIsSelected()}
                onCheckedChange={(value) => row.toggleSelected(!!value)}
                aria-label="Select row"
                className="rounded-none"
            />
        ),
        enableSorting: false,
        enableHiding: false,
    },
    {
        accessorKey: "name",
        header: ({ column }) => (
            <TableColumnHeader column={column} title="Name" />
        ),
        cell: ({ row }) => (
            <Link
                to="/workflow/package/$id"
                params={{ id: row.original.id }}
                className="font-semibold text-foreground hover:text-primary transition-colors cursor-pointer"
            >
                {row.getValue("name")}
            </Link>
        ),
    },
    {
        accessorKey: "description",
        header: ({ column }) => (
            <TableColumnHeader column={column} title="Description" />
        ),
        cell: ({ row }) => (
            <div className="text-muted-foreground">{row.getValue("description")}</div>
        ),
    },
    {
        accessorKey: "packageStatus",
        header: ({ column }) => (
            <TableColumnHeader column={column} title="Package Status" />
        ),
        cell: ({ row }) => (
            <PackageStatusBadge status={row.getValue("packageStatus")} />
        ),
    },
    {
        accessorKey: "workflowStatus",
        header: ({ column }) => (
            <TableColumnHeader column={column} title="Workflow Status" />
        ),
        cell: ({ row }) => (
            <WorkflowStatusText status={row.getValue("workflowStatus")} />
        ),
    },
    {
        accessorKey: "dateCreated",
        header: ({ column }) => (
            <TableColumnHeader
                column={column}
                title="Date Created"
                filterIcon="calendar"
            />
        ),
        cell: ({ row }) => (
            <div className="flex items-center gap-2 text-muted-foreground">
                <CalendarDays className="h-4 w-4 opacity-50" />
                {row.getValue("dateCreated")}
            </div>
        ),
    },
];
