"use client";

import * as React from "react";
import { Info, Loader2, Code } from "lucide-react";
import {
    Dialog,
    DialogContent,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { SourceControlDefinition } from "@/app/(dashboard)/workflow/package/types";

interface SyncCodeDialogProps {
    isOpen: boolean;
    onClose: () => void;
    sourceControlList: SourceControlDefinition[];
    onConfirm: (sourceControlDefinition: string) => Promise<void>;
    isLoading: boolean;
}

export function SyncCodeDialog({
    isOpen,
    onClose,
    sourceControlList,
    onConfirm,
    isLoading,
}: SyncCodeDialogProps) {
    const [selectedDefinition, setSelectedDefinition] = React.useState<string>("");

    // Set default selection if list is available
    React.useEffect(() => {
        if (isOpen && sourceControlList.length > 0) {
            setSelectedDefinition(sourceControlList[0].sourceControlDefinition);
        }
    }, [isOpen, sourceControlList]);

    const handleConfirm = async () => {
        if (!selectedDefinition) return;
        await onConfirm(selectedDefinition);
    };

    return (
        <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
            <DialogContent className="sm:max-w-[500px] p-0 overflow-hidden border-none shadow-2xl">
                <DialogHeader className="px-6 py-4 space-y-0 border-b">
                    <DialogTitle className="text-lg font-semibold flex items-center gap-2">
                        <Code className="h-5 w-5 text-primary" />
                        Sync Source Code from Repository
                    </DialogTitle>
                </DialogHeader>

                <div className="p-0 pb-6 space-y-6">
                    <div className="bg-info border rounded-lg p-6 flex gap-4 mx-6">
                        <Info className="h-5 w-5 shrink-0 mt-0.5" />
                        <p className="text-sm leading-relaxed">
                            This screen is used to pull source code from the specified Source Control Definition
                        </p>
                    </div>

                    <div className="space-y-2 px-6">
                        <Label htmlFor="sc-def" className="text-sm font-semibold">
                            Source Control Definition
                        </Label>
                        <Select
                            value={selectedDefinition}
                            onValueChange={setSelectedDefinition}
                        >
                            <SelectTrigger id="sc-def" className="w-full">
                                <SelectValue placeholder="Select Source Control" />
                            </SelectTrigger>
                            <SelectContent>
                                {sourceControlList.map((sc) => (
                                    <SelectItem
                                        key={sc.sourceControlDefinition}
                                        value={sc.sourceControlDefinition}
                                    >
                                        {sc.displayText}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                </div>

                <DialogFooter className="px-6 py-4 flex sm:justify-between items-center border-t bg-muted/30">
                    <Button variant="secondary" onClick={onClose} disabled={isLoading}>
                        Close Window
                    </Button>
                    <Button
                        onClick={handleConfirm}
                        disabled={!selectedDefinition || isLoading}
                        className="min-w-[140px]"
                    >
                        {isLoading ? (
                            <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                Syncing...
                            </>
                        ) : (
                            "Sync Versioned Items"
                        )}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
