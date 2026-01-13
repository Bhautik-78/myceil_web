"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { transformNameInput } from "@/lib/utils";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Loader2 } from "lucide-react";

interface ClonePackageDialogProps {
    isOpen: boolean;
    onClose: () => void;
    onClone: (newName: string, archiveExisting: boolean) => Promise<void>;
    isLoading: boolean;
}

export function ClonePackageDialog({ isOpen, onClose, onClone, isLoading }: ClonePackageDialogProps) {
    const [newName, setNewName] = useState("");
    const [archiveExisting, setArchiveExisting] = useState(false);

    const handleClone = async () => {
        if (!newName.trim()) return;
        await onClone(newName, archiveExisting);
        setNewName("");
    };

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle className="text-lg font-semibold">Package Clone Options</DialogTitle>
                </DialogHeader>
                <DialogDescription className="sr-only">
                    Options for cloning the current package, including setting a new name and archiving.
                </DialogDescription>
                
                <div className="grid gap-6 py-4">
                    <div className="space-y-2">
                        <Label htmlFor="newName" className="text-sm font-medium">
                            New Package Name
                        </Label>
                        <Input
                            id="newName"
                            placeholder="Enter Package name"
                            value={newName}
                            onChange={(e) => setNewName(transformNameInput(e.target.value))}
                            className="w-full"
                        />
                    </div>
                    
                    <div className="flex items-center space-x-2">
                        <Checkbox 
                            id="archive" 
                            checked={archiveExisting}
                            onCheckedChange={(checked) => setArchiveExisting(checked as boolean)}
                        />
                        <Label 
                            htmlFor="archive" 
                            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                        >
                            Archive Existing Package
                        </Label>
                    </div>
                </div>

                <DialogFooter className="flex sm:justify-between items-center sm:space-x-4 pt-4 border-t">
                    <Button 
                        variant="ghost" 
                        onClick={onClose}
                        className="text-foreground hover:bg-muted"
                    >
                        Cancel
                    </Button>
                    <Button 
                        onClick={handleClone}
                        disabled={isLoading || !newName.trim()}
                        className="bg-primary hover:bg-primary/90 text-primary-foreground min-w-[120px]"
                    >
                        {isLoading ? (
                            <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                Cloning...
                            </>
                        ) : (
                            "Clone Package"
                        )}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
