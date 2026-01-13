"use client";

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Loader2, Info } from "lucide-react";

interface UnarchiveDialogProps {
    isOpen: boolean;
    onClose: () => void;
    onUnarchive: () => Promise<void>;
    isLoading: boolean;
}

export function UnarchiveDialog({ isOpen, onClose, onUnarchive, isLoading }: UnarchiveDialogProps) {
    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-[500px] p-0 overflow-hidden border-none shadow-2xl">
                <DialogHeader className=" px-6 py-4 space-y-0 border-b">
                    <DialogTitle className="text-lg font-semibold flex items-center gap-2">
                         Unarchive Package
                    </DialogTitle>
                </DialogHeader>
                <div className="p-0 pb-6 space-y-6">
                    <div className="bg-info border rounded-lg p-6 flex gap-4 mx-6 my-6">
                        <Info className="h-5 w-5 shrink-0 mt-0.5" />
                        <p className="text-sm leading-relaxed">
                            This screen is used to unarchive your package. This will move the package back to the active workflow. Click the 'Unarchive' button below to process this request.
                        </p>
                    </div>
                </div>

                <DialogFooter className="px-6 py-4 flex sm:justify-between items-center border-t bg-muted/30">
                    <Button 
                        variant="secondary" 
                        onClick={onClose}
                    >
                        Cancel
                    </Button>
                    <Button 
                        onClick={onUnarchive}
                        disabled={isLoading}
                        className="min-w-[100px] text-white"
                    >
                        {isLoading ? (
                            <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                Processing...
                            </>
                        ) : (
                            "Unarchive"
                        )}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
