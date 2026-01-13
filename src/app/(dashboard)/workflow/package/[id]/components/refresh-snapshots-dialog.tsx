"use client";

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Loader2, RefreshCcw } from "lucide-react";

interface RefreshSnapshotsDialogProps {
    isOpen: boolean;
    onClose: () => void;
    onRefresh: () => Promise<void>;
    isLoading: boolean;
}

export function RefreshSnapshotsDialog({ isOpen, onClose, onRefresh, isLoading }: RefreshSnapshotsDialogProps) {
    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-[650px] p-0 border-none shadow-2xl">
                <DialogHeader className="px-6 py-4 space-y-0 border-b">
                    <DialogTitle className="text-lg font-semibold flex items-center gap-2">
                        <RefreshCcw className="h-5 w-5" />
                        Refresh Snapshots
                    </DialogTitle>
                </DialogHeader>
                <DialogDescription className="sr-only">
                    Globally refresh the content of your package from the original source.
                </DialogDescription>
                
                <div className="p-8 space-y-6 text-sm overflow-y-auto max-h-[60vh]">
                    <div className="bg-info border rounded-lg p-6 space-y-4">
                        <p className="text-foreground text-sm leading-relaxed">
                            This screen is used to globally refresh the content of your package from the original source used during the original extract. Please ensure that the original source environment still exists. Also, please note that <span className="font-bold underline">ALL</span> snapshots will be updated as a result of a refresh operation. If you wish exercise a finer level of control over the items you wish to refresh, please us the <i className="font-semibold italic">Package Compare</i> functionality. The <i className="font-semibold italic">Package Compare</i> functionality allows you to merge your configuration from the underlying sources in a more visual manner.
                        </p>
                        <p className="">
                            There are four modes of comparison: Match, Delta, Missing Source and Missing Target.
                        </p>
                        <ul className="space-y-3 pl-4">
                            <li className="">
                                <span className="font-bold text-foreground">• Match:</span> Data match found. No action is required.
                            </li>
                            <li className="">
                                <span className="font-bold text-foreground">• Delta:</span> Data match found, but there are value differences between the records. A merge will update the snapshot in the package.
                            </li>
                            <li className="">
                                <span className="font-bold text-foreground">• Missing Source:</span> The record is found in the target but missing in the package. A merge will add the missing record to the snapshot in the package.
                            </li>
                            <li className="">
                                <span className="font-bold text-foreground">• Missing Target:</span> The record exists in the package but not in the target environment. A merge will remove the entry from the package/snapshot.
                            </li>
                        </ul>
                        <p>You may cherry-pick and perform individual merges for modes listed above. Please note that if you remove a parent record as a result of a merge operation (Missing Target), then the child records will be automatically removed. If you wish to perform a "Merge All", you should use the "Refresh Snapshots" function on this screen.
                    </p>
                    
                    </div>

                    

                    
                </div>

                <DialogFooter className="px-6 py-4 flex sm:justify-between items-center border-t">
                    <Button 
                        variant="secondary" 
                        onClick={onClose}
                    >
                        Cancel
                    </Button>
                    <Button 
                        onClick={onRefresh}
                        disabled={isLoading}
                        className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold min-w-[160px]"
                    >
                        {isLoading ? (
                            <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                Refreshing...
                            </>
                        ) : (
                            "Refresh Snapshots"
                        )}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
