"use client";

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Loader2, Info } from "lucide-react";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useState, useEffect } from "react";
import { UserGroup } from "../../../package/types";

interface ShareAccessDialogProps {
    isOpen: boolean;
    onClose: () => void;
    userGroups: UserGroup[];
    onConfirm: (broadCastGroup: string) => Promise<void>;
    isLoading: boolean;
}

export function ShareAccessDialog({ isOpen, onClose, userGroups, onConfirm, isLoading }: ShareAccessDialogProps) {
    const [selectedGroup, setSelectedGroup] = useState<string>("");

    useEffect(() => {
        if (isOpen) {
            setSelectedGroup("");
        }
    }, [isOpen]);

    const handleSave = async () => {
        if (!selectedGroup) return;
        await onConfirm(selectedGroup);
    };

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-[600px] p-0 overflow-hidden border-none shadow-2xl">
                <DialogHeader className="px-6 py-4 space-y-0 border-b">
                    <DialogTitle className="text-lg font-semibold">Share Package Access</DialogTitle>
                </DialogHeader>

                <div className="p-0 pb-6 space-y-6">
                    <div className="bg-info border rounded-lg p-6 flex gap-4 mx-6 my-6">
                        <Info className="h-5 w-5 shrink-0 mt-0.5" />
                        <p className="text-sm leading-relaxed">
                            This screen allows the package owner to grant update privileges to this package to all users belonging the assigned user group
                        </p>
                    </div>

                    <div className="space-y-2 px-6">
                        <Label htmlFor="user-group" className="text-sm font-semibold text-foreground">
                            User Group
                        </Label>
                        <Select 
                            value={selectedGroup} 
                            onValueChange={setSelectedGroup}
                            disabled={isLoading}
                        >
                            <SelectTrigger id="user-group" className="w-full h-11 bg-background border-input">
                                <SelectValue placeholder="Select user group" />
                            </SelectTrigger>
                            <SelectContent>
                                {userGroups.filter(g => g.id).map((group) => (
                                    <SelectItem key={group.id} value={group.id}>
                                        {group.displayText}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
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
                        onClick={handleSave}
                        disabled={isLoading || !selectedGroup}
                        className="bg-primary hover:bg-primary/90 text-white min-w-[120px]"
                    >
                        {isLoading ? (
                            <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                Saving...
                            </>
                        ) : (
                            "Save Changes"
                        )}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
