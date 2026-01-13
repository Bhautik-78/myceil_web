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
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

interface MigrationDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    selectedCount: number;
    targetDefinitions: { targetDefinition: string; targetDefinitionDisplayText: string }[];
    onConfirm: (target: string, comments: string) => Promise<void>;
}

export function MigrationDialog({
    open,
    onOpenChange,
    selectedCount,
    targetDefinitions,
    onConfirm,
}: MigrationDialogProps) {
    const [target, setTarget] = React.useState<string>("");
    const [comments, setComments] = React.useState<string>("");
    const [isSubmitting, setIsSubmitting] = React.useState(false);
    const [error, setError] = React.useState<string | null>(null);

    // Reset state when dialog opens
    React.useEffect(() => {
        if (open) {
            setTarget("");
            setComments("");
            setIsSubmitting(false);
            setError(null);
        }
    }, [open]);

    const handleSave = async () => {
        if (!target) return;
        setIsSubmitting(true);
        setError(null);
        try {
            await onConfirm(target, comments);
            onOpenChange(false);
        } catch (err: any) {
            console.error("Migration request failed:", err);
            setError(err || "Failed to submit migration request");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[600px] p-0 overflow-hidden border-none shadow-2xl">
                <DialogHeader className="px-6 py-4 space-y-0 border-b">
                    <DialogTitle className="text-lg font-semibold">Migration Request Manager</DialogTitle>
                </DialogHeader>

                <div className="p-0 py-6 space-y-6">
                    <div className="bg-info border rounded-lg p-6 flex gap-4 mx-6">
                        <Info className="h-5 w-5 shrink-0 mt-0.5" />
                        <p className="text-sm leading-relaxed">
                            Please complete the form below and click 'Save' to submit a new
                            migration request. Disabled fields indicate that an active Migration
                            Request workflow exists for this package.
                        </p>
                    </div>

                    {error && (
                        <div className="mx-6">
                            <Alert variant="destructive">
                                <AlertDescription>{error}</AlertDescription>
                            </Alert>
                        </div>
                    )}

                    <div className="grid gap-4 px-6">
                        <div className="grid gap-2">
                            <Label htmlFor="target-env" className="font-semibold text-foreground">Target Definition</Label>
                            <Select value={target} onValueChange={setTarget}>
                                <SelectTrigger id="target-env" className="w-full">
                                    <SelectValue placeholder="Select target" />
                                </SelectTrigger>
                                <SelectContent>
                                    {targetDefinitions.map((def) => (
                                        <SelectItem key={def.targetDefinition} value={def.targetDefinition}>
                                            {def.targetDefinitionDisplayText}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="comments" className="font-semibold text-foreground">Comments</Label>
                            <Textarea
                                id="comments"
                                placeholder="Add any additional details"
                                className="resize-none min-h-[100px]"
                                value={comments}
                                onChange={(e) => setComments(e.target.value)}
                            />
                        </div>
                    </div>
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
                        onClick={handleSave}
                        disabled={!target || isSubmitting}
                        className="min-w-[80px]"
                    >
                        {isSubmitting ? (
                            <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                Saving...
                            </>
                        ) : (
                            "Save"
                        )}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
