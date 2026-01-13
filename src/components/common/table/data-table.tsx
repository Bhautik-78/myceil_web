"use client";

import * as React from "react";
import {
    ColumnDef,
    flexRender,
    getCoreRowModel,
    getPaginationRowModel,
    getSortedRowModel,
    SortingState,
    ColumnFiltersState,
    getFilteredRowModel,
    VisibilityState,
    useReactTable,
} from "@tanstack/react-table";

import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";

import { Button } from "@/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuCheckboxItem,
    DropdownMenuContent,
    DropdownMenuTrigger,
    DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Download, LayoutPanelTop, Loader2, RotateCcw, Search } from "lucide-react";

interface GenericDataTableProps<TData, TValue> {
    columns: ColumnDef<TData, TValue>[];
    data: TData[];
    isLoading?: boolean;
    error?: string | null;
    onReset?: () => void;
    exportFileName?: string;
    showDefaultActions?: boolean;
    title?: string;
    enableSearch?: boolean;
    enableRefresh?: boolean;
    enableColumnVisibility?: boolean;
    enableExport?: boolean;
    rowSelection?: {};
    setRowSelection?: (selection: any) => void;
    tableMeta?: any;
}

export function GenericDataTable<TData, TValue>({
    columns,
    data,
    isLoading,
    error,
    onReset,
    exportFileName = "table-data",
    showDefaultActions = true,
    title,
    enableRefresh = true,
    enableColumnVisibility = true,
    enableExport = true,
    rowSelection: controlledRowSelection,
    setRowSelection: controlledSetRowSelection,
    tableMeta,
}: GenericDataTableProps<TData, TValue>) {
    const [sorting, setSorting] = React.useState<SortingState>([]);
    const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([]);
    const [columnVisibility, setColumnVisibility] = React.useState<VisibilityState>({});
    const [internalRowSelection, setInternalRowSelection] = React.useState({});

    const rowSelection = controlledRowSelection ?? internalRowSelection;
    const setRowSelection = controlledSetRowSelection ?? setInternalRowSelection;
    const [globalFilter, setGlobalFilter] = React.useState("");

    const table = useReactTable({
        data,
        columns,
        getCoreRowModel: getCoreRowModel(),
        getPaginationRowModel: getPaginationRowModel(),
        onSortingChange: setSorting,
        getSortedRowModel: getSortedRowModel(),
        onColumnFiltersChange: setColumnFilters,
        getFilteredRowModel: getFilteredRowModel(),
        onColumnVisibilityChange: setColumnVisibility,
        onRowSelectionChange: setRowSelection,
        onGlobalFilterChange: setGlobalFilter,
        state: {
            sorting,
            columnFilters,
            columnVisibility,
            rowSelection,
            globalFilter,
        },
        meta: tableMeta,
    });

    // Helper to get column display name from meta or fallback
    const getColumnDisplayName = (column: any): string => {
        const meta = column.columnDef.meta as { headerName?: string } | undefined;
        return meta?.headerName || column.id;
    };

    const exportToCSV = (onlyVisible = false) => {
        const rowsToExport = onlyVisible ? table.getRowModel().rows : table.getCoreRowModel().rows;
        const visibleColumns = table.getAllColumns().filter(col => col.getIsVisible() && col.id !== "select");
        
        // Use meta.headerName for CSV headers, fallback to column id
        const header = visibleColumns.map(col => {
            const displayName = getColumnDisplayName(col);
            return `"${displayName}"`;
        }).join(",");
        
        const csvRows = rowsToExport.map(row => {
            return visibleColumns.map(col => {
                const value = row.getValue(col.id);
                const strValue = value !== undefined && value !== null ? String(value) : "";
                return `"${strValue.replace(/"/g, '""')}"`;
            }).join(",");
        });

        const csvContent = [header, ...csvRows].join("\n");
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement("a");
        const url = URL.createObjectURL(blob);
        link.setAttribute("href", url);
        link.setAttribute("download", `${exportFileName}.csv`);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const exportToSQL = () => {
        const rowsToExport = table.getCoreRowModel().rows;
        const visibleColumns = table.getAllColumns().filter(col => col.getIsVisible() && col.id !== "select");
        
        const sqlContent = rowsToExport.map(row => {
            const tableName = "SNAPSHOT_ITEMS";
            const columnsArr = visibleColumns.map(col => `"${getColumnDisplayName(col)}"`).join(", ");
            const valuesArr = visibleColumns.map(col => {
                const value = row.getValue(col.id);
                return value !== undefined && value !== null ? `'${String(value).replace(/'/g, "''")}'` : "NULL";
            }).join(", ");
            return `INSERT INTO ${tableName} (${columnsArr}) VALUES (${valuesArr});`;
        }).join("\n");

        const blob = new Blob([sqlContent], { type: 'text/plain;charset=utf-8;' });
        const link = document.createElement("a");
        const url = URL.createObjectURL(blob);
        link.setAttribute("href", url);
        link.setAttribute("download", `${exportFileName}.sql`);
        link.click();
    };

    const handleReset = () => {
        setSorting([]);
        setColumnFilters([]);
        setColumnVisibility({});
        setGlobalFilter("");
        if (onReset) onReset();
    };

    return (
        <div className="space-y-4">
            {showDefaultActions && (
                <div className="flex items-center justify-between px-1">
                    <div className="flex items-center gap-4 flex-1">
                        { title && (
                            <h2 className="text-lg font-bold text-foreground">{title}</h2>
                        )}
                    </div>
                    <div className="flex items-center gap-2">
                        {enableRefresh && (
                            <Button 
                                variant="outline" 
                                size="sm" 
                                onClick={handleReset} 
                                className="h-10 px-4 gap-2 border-border shadow-sm text-sm font-medium"
                            >
                                <RotateCcw className="h-4 w-4" />
                                Reset
                            </Button>
                        )}
                        
                        {enableColumnVisibility && (
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button variant="outline" size="sm" className="h-10 px-4 gap-2 border-border shadow-sm text-sm font-medium">
                                        <LayoutPanelTop className="h-4 w-4" />
                                        Columns
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end" className="w-[200px]">
                                    {table
                                        .getAllColumns()
                                        .filter((column) => column.getCanHide())
                                        .map((column) => {
                                            const displayName = getColumnDisplayName(column);
                                            return (
                                                <DropdownMenuCheckboxItem
                                                    key={column.id}
                                                    checked={column.getIsVisible()}
                                                    onCheckedChange={(value) =>
                                                        column.toggleVisibility(!!value)
                                                    }
                                                >
                                                    {displayName}
                                                </DropdownMenuCheckboxItem>
                                            );
                                        })}
                                </DropdownMenuContent>
                            </DropdownMenu>
                        )}

                        {enableExport && (
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button variant="outline" size="sm" className="h-10 px-4 gap-2 border-border shadow-sm text-sm font-medium">
                                        <Download className="h-4 w-4" />
                                        Export
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end" className="w-64">
                                    <DropdownMenuItem onClick={() => exportToCSV(false)} className="cursor-pointer py-2.5">
                                        Export as CSV File
                                    </DropdownMenuItem>
                                    <DropdownMenuItem onClick={exportToSQL} className="cursor-pointer py-2.5 border-t">
                                        Export as SQL File
                                    </DropdownMenuItem>
                                    <DropdownMenuItem onClick={() => exportToCSV(true)} className="cursor-pointer py-2.5 border-t">
                                        Export visible data as csv
                                    </DropdownMenuItem>
                                    <DropdownMenuItem onClick={() => exportToCSV(true)} className="cursor-pointer py-2.5 border-t">
                                        Export visible data as excel
                                    </DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>
                        )}
                    </div>
                </div>
            )}

            <div className="rounded-md border border-border bg-card overflow-hidden">
                <div className="w-full overflow-x-auto min-h-[400px] max-h-[700px] relative">
                    <Table className="relative border-collapse">
                        <TableHeader className="sticky top-0 z-20">
                            {table.getHeaderGroups().map((headerGroup) => (
                                <TableRow key={headerGroup.id} className="hover:bg-transparent border-b border-border">
                                    {headerGroup.headers.map((header) => {
                                        return (
                                            <TableHead key={header.id} className="h-auto py-3 px-4 first:pl-4 last:pr-4">
                                                {header.isPlaceholder
                                                    ? null
                                                    : flexRender(
                                                        header.column.columnDef.header,
                                                        header.getContext()
                                                    )}
                                            </TableHead>
                                        );
                                    })}
                                </TableRow>
                            ))}
                        </TableHeader>
                        <TableBody>
                            {isLoading ? (
                                <TableRow>
                                    <TableCell colSpan={columns.length} className="h-24 text-center">
                                        <div className="flex items-center justify-center gap-2">
                                            <Loader2 className="h-4 w-4 animate-spin text-primary" />
                                            <span>Loading data...</span>
                                        </div>
                                    </TableCell>
                                </TableRow>
                            ) : error ? (
                                <TableRow>
                                    <TableCell colSpan={columns.length} className="h-24 text-center text-destructive">
                                        {error}
                                    </TableCell>
                                </TableRow>
                            ) : table.getRowModel().rows?.length ? (
                                table.getRowModel().rows.map((row) => (
                                    <TableRow
                                        key={row.id}
                                        data-state={row.getIsSelected() && "selected"}
                                        className="border-b border-border last:border-0 hover:bg-muted/5 transition-colors"
                                    >
                                        {row.getVisibleCells().map((cell) => (
                                            <TableCell key={cell.id} className="px-4 py-3 align-middle">
                                                {flexRender(cell.column.columnDef.cell, cell.getContext())}
                                            </TableCell>
                                        ))}
                                    </TableRow>
                                ))
                            ) : (
                                <TableRow>
                                    <TableCell colSpan={columns.length} className="h-24 text-center">
                                        No results.
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                </Table>
                </div>
            </div>
            
            <div className="flex items-center justify-between px-2 pt-4">
                <div className="text-sm text-muted-foreground">
                    {table.getFilteredSelectedRowModel().rows.length} of{" "}
                    {table.getFilteredRowModel().rows.length} row(s) selected.
                </div>
                <div className="flex items-center space-x-2">
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => table.previousPage()}
                        disabled={!table.getCanPreviousPage()}
                        className="h-8"
                    >
                        Previous
                    </Button>
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => table.nextPage()}
                        disabled={!table.getCanNextPage()}
                        className="h-8"
                    >
                        Next
                    </Button>
                </div>
            </div>
        </div>
    );
}
