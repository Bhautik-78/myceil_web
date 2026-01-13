"use client";

import * as React from "react";
import { Info, Loader2 } from "lucide-react";
import {
    Dialog,
    DialogContent,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";

interface ArchiveDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    selectedCount: number;
    onConfirm: () => Promise<void>;
    isSinglePackage?: boolean;
}

export function ArchiveDialog({
    open,
    onOpenChange,
    selectedCount,
    onConfirm,
    isSinglePackage=false,
}: ArchiveDialogProps) {
    const [isSubmitting, setIsSubmitting] = React.useState(false);
    const [error, setError] = React.useState<string | null>(null);

    // Reset state when dialog opens
    React.useEffect(() => {
        if (open) {
            setIsSubmitting(false);
            setError(null);
        }
    }, [open]);

    const handleArchive = async () => {
        setIsSubmitting(true);
        setError(null);
        try {
            await onConfirm();
            onOpenChange(false);
        } catch (err: any) {
            console.error("Archive request failed:", err);
            setError(err || "Failed to archive package(s)");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[600px] p-0 overflow-hidden border-none shadow-2xl">
                <DialogHeader className="px-6 py-4 space-y-0 border-b">
                    <DialogTitle className="text-lg font-semibold">Package Archive</DialogTitle>
                </DialogHeader>

                <div className="p-0 py-6 space-y-6">
                    {!isSinglePackage && (
                        <div className="bg-info border rounded-lg p-6 flex gap-4 mx-6">
                            <Info className="h-5 w-5 shrink-0 mt-0.5" />
                            <p className="text-sm leading-relaxed">
                                Use this form to archive unwanted packages in bulk. Click the
                                'Archive' button below to process this request.
                            </p>
                        </div>
                    )}

                    {error && (
                        <div className="mx-6">
                            <Alert variant="destructive">
                                <AlertDescription>{error}</AlertDescription>
                            </Alert>
                        </div>
                    )}

                    {isSinglePackage ? (
                        <div className="py-2 px-6">
                            <p className="text-sm text-muted-foreground">
                                Are you sure you want to archive this package?
                            </p>
                        </div>
                    ) : (
                        <div className="py-2 px-6">
                            <p className="text-sm text-muted-foreground">
                                You have selected <span className="font-semibold text-foreground">{selectedCount}</span> package(s) to archive. 
                                This action will move the selected packages to the archive.
                            </p>
                        </div>
                    )}
                </div>

                <DialogFooter className="px-6 py-4 flex sm:justify-between items-center border-t bg-muted/30">
                    <Button 
                        variant="secondary" 
                        onClick={() => onOpenChange(false)}
                        disabled={isSubmitting}
                    >
                        Cancel
                    </Button>
                    <Button
                        onClick={handleArchive}
                        variant="destructive"
                        disabled={isSubmitting}
                        className="min-w-[80px] text-white"
                    >
                        {isSubmitting ? (
                            <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                Archiving...
                            </>
                        ) : (
                            "Archive"
                        )}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
