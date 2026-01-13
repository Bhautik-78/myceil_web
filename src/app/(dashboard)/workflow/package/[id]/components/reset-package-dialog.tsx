"use client";

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Loader2, Info } from "lucide-react";

interface ResetPackageDialogProps {
    isOpen: boolean;
    onClose: () => void;
    onReset: () => Promise<void>;
    isLoading: boolean;
}

export function ResetPackageDialog({ isOpen, onClose, onReset, isLoading }: ResetPackageDialogProps) {
    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-[500px] p-0 overflow-hidden border-none shadow-2xl">
                <DialogHeader className=" px-6 py-4 space-y-0 border-b">
                    <DialogTitle className="text-lg font-semibold flex items-center gap-2">
                         Reset Package
                    </DialogTitle>
                </DialogHeader>
                <DialogDescription className="sr-only">
                    This action will reset your package by deleting all snapshots and source code.
                </DialogDescription>
                
               
                    <div className="bg-info border rounded-lg p-6 flex gap-4 mx-6">
                        <Info className="h-5 w-5 shrink-0 mt-0.5" />
                        <p className="text-sm leading-relaxed">
                            This screen is used to reset your package by deleting <span className="font-bold underline">all</span> snapshots and source code previously extracted into this package.
                        </p>
                    </div>

                <DialogFooter className="px-6 py-4 flex sm:justify-between items-center border-t">
                    <Button 
                        variant="secondary" 
                        onClick={onClose}
                    >
                        Cancel
                    </Button>
                    <Button 
                        onClick={onReset}
                        disabled={isLoading}
                        
                    >
                        {isLoading ? (
                            <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                Resetting...
                            </>
                        ) : (
                            "Reset/Clear Package"
                        )}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
