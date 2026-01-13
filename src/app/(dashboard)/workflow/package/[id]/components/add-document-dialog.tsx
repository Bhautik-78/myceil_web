"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogClose } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Paperclip, X } from "lucide-react";

interface AddDocumentDialogProps {
    onAddDocument: (message: string, file: File | null) => void;
    isLoading?: boolean;
}

export function AddDocumentDialog({ onAddDocument, isLoading }: AddDocumentDialogProps) {
    const [open, setOpen] = useState(false);
    const [message, setMessage] = useState("");
    const [file, setFile] = useState<File | null>(null);
    const [importBasis, setImportBasis] = useState<string>("");

    const handleSubmit = () => {
        onAddDocument(message, file);
        setOpen(false);
        // Reset form
        setMessage("");
        setFile(null);
        setImportBasis("");
    };

    return (
         <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button variant="outline" className="gap-2 h-10 px-4 border-border shadow-sm text-sm font-medium">
                    <Paperclip className="h-4 w-4" />
                    Add Notes/Attachment
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[552px] p-0 overflow-hidden">
                <DialogHeader className="px-4 py-3 border-b flex flex-row items-center justify-between space-y-0 bg-muted/30">
                    <DialogTitle className="text-sm font-semibold">Add Notes/Attachment</DialogTitle>
                </DialogHeader>
                <div className="p-6 space-y-6">
                    <div className="space-y-2">
                        <Label htmlFor="file">Package Name</Label>
                        <Input
                            id="file"
                            type="file"
                            className="h-10 cursor-pointer file:mr-4 file:py-2 file:px-4 file:border-0 file:text-sm file:font-medium file:bg-transparent"
                            onChange={(e) => setFile(e.target.files?.[0] || null)}
                        />
                    </div>
                    
                    <div className="space-y-2">
                        <Label htmlFor="message">Notes</Label>
                        <Textarea
                            id="message"
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            placeholder="Add notes or additional context for this request"
                            className="min-h-[140px] resize-none"
                        />
                    </div>

                    <div className="space-y-2">
                         <Label htmlFor="basis">Data Import Basis</Label>
                         <Select value={importBasis} onValueChange={setImportBasis}>
                            <SelectTrigger id="basis" className="w-full h-10">
                                <SelectValue placeholder="Select the basis for data import" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="full">Full Import</SelectItem>
                                <SelectItem value="incremental">Incremental Import</SelectItem>
                                <SelectItem value="schema-only">Schema Only</SelectItem>
                            </SelectContent>
                         </Select>
                    </div>
                </div>
                <DialogFooter className="px-6 py-4 flex flex-row items-center justify-between sm:justify-between border-t gap-2">
                    <DialogClose asChild>
                        <Button 
                            variant="secondary" 
                            className="bg-transparent hover:bg-accent hover:text-accent-foreground border-none shadow-none"
                        >
                            Cancel
                        </Button>
                    </DialogClose>
                    <Button 
                        onClick={handleSubmit} 
                        disabled={isLoading || !message}
                        className="bg-primary text-primary-foreground min-w-[100px]"
                    >
                        Submit
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
