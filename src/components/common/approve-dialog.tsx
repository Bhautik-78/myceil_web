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
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

interface ApproveDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    selectedCount: number;
    onConfirm: (comments: string) => Promise<void>;
}

export function ApproveDialog({
    open,
    onOpenChange,
    selectedCount,
    onConfirm,
}: ApproveDialogProps) {
    const [comments, setComments] = React.useState<string>("");
    const [isSubmitting, setIsSubmitting] = React.useState(false);
    const [error, setError] = React.useState<string | null>(null);

    // Reset state when dialog opens
    React.useEffect(() => {
        if (open) {
            setComments("");
            setIsSubmitting(false);
            setError(null);
        }
    }, [open]);

    const handleConfirm = async () => {
        setIsSubmitting(true);
        setError(null);
        try {
            await onConfirm(comments);
            onOpenChange(false);
        } catch (err: any) {
            console.error("Approve request failed:", err);
            setError(err || "Failed to approve package(s)");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[600px] gap-6">
                <DialogHeader>
                    <DialogTitle>Approve Package(s)</DialogTitle>
                </DialogHeader>

                <Alert variant="info">
                    <Info className="h-4 w-4" />
                    <AlertDescription>
                        Please enter comments below and click 'Approve' to process this request.
                        You are approving {selectedCount} package(s).
                    </AlertDescription>
                </Alert>

                {error && (
                    <Alert variant="destructive">
                        <AlertDescription>{error}</AlertDescription>
                    </Alert>
                )}

                <div className="grid gap-2">
                    <Label htmlFor="comments" className="font-semibold text-foreground">Comments</Label>
                    <Textarea
                        id="comments"
                        placeholder="Add any additional details"
                        className="resize-none min-h-[100px]"
                        value={comments}
                        onChange={(e) => setComments(e.target.value)}
                        disabled={isSubmitting}
                    />
                </div>

                <DialogFooter className="flex items-center !justify-between gap-2">
                    <Button 
                        variant="ghost" 
                        onClick={() => onOpenChange(false)}
                        disabled={isSubmitting}
                    >
                        Cancel
                    </Button>
                    <Button
                        onClick={handleConfirm}
                        disabled={isSubmitting}
                        className="min-w-[80px] bg-status-success hover:bg-status-success/90 text-white"
                    >
                        {isSubmitting ? (
                            <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                Approving...
                            </>
                        ) : (
                            "Approve"
                        )}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
