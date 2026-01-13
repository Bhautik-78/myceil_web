"use client";

import { useAppSelector } from "@/store/hooks";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Telescope } from "lucide-react";
import { useState, useMemo } from "react";
import { GenericDataTable } from "@/components/common/table/data-table";
import { ColumnDef } from "@tanstack/react-table";
import { Checkbox } from "@/components/ui/checkbox";
import { Separator } from "@/components/ui/separator";

interface LookupResult {
    val: string;
    displayText: string;
}

interface LookupHelpersDialogProps {
    isOpen: boolean;
    onClose: () => void;
    onSelect: (value: string) => void;
}

export function LookupHelpersDialog({ isOpen, onClose, onSelect }: LookupHelpersDialogProps) {
    const { lookupResults, lookupLoading } = useAppSelector((state) => state.snapshot);
    const [rowSelection, setRowSelection] = useState({});

    const columns: ColumnDef<LookupResult>[] = useMemo(
        () => [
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
                enableSorting: false,
                enableHiding: false,
            },
            {
                accessorKey: "val",
                header: "Name",
                meta: { headerName: "Name" },
            },
            {
                accessorKey: "displayText",
                header: "Description",
                meta: { headerName: "Description" },
            },
        ],
        []
    );

    const handleContinue = () => {
        const selectedIndices = Object.keys(rowSelection).map(Number);
        const selectedValues = selectedIndices
            .map((index) => lookupResults[index]?.val) // Safe access in case of index mismatch (though improbable with default rowId)
            .filter(Boolean); // Remove any undefineds if mapping fails
        
        // Join with comma + space if multiple
        const valueString = selectedValues.join(", ");
        onSelect(valueString);
    };

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="max-w-4xl p-6 overflow-hidden border-none shadow-2xl bg-background rounded-xl">
                <DialogHeader className="flex flex-row items-center justify-between">
                    <div className="flex items-center gap-3">
                        <Telescope />
                        <Separator orientation="vertical" className="h-4" /> 
                        <DialogTitle className="text-sm font-semibold">
                            Lookup Helpers
                        </DialogTitle>
                    </div>
                </DialogHeader>

                <div className="py-4">
                    <GenericDataTable
                        columns={columns}
                        data={lookupResults || []}
                        isLoading={lookupLoading}
                        enableRefresh={false}
                        enableExport={false}
                        enableColumnVisibility={false}
                        rowSelection={rowSelection}
                        setRowSelection={setRowSelection}
                    />
                </div>

                <DialogFooter className="flex justify-between items-center sm:justify-between border-t pt-4">
                    <Button 
                        variant="ghost" 
                        onClick={onClose}
                    >
                        Cancel
                    </Button>
                    <Button 
                        onClick={handleContinue}
                        disabled={Object.keys(rowSelection).length === 0}
                    >
                        Continue
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
