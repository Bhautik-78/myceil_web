"use client";

import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { 
    Copy, 
    RotateCw, 
    Save, 
    MoreVertical, 
    Plus,
    Loader2
} from "lucide-react";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
    Dialog,
    DialogContent,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogDescription
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ReleaseStatusBadge } from "../../components/status-badge";

interface ReleaseHeaderProps {
    releaseId: string;
    description: string;
    status: string;
    requestor?: string;
    creationDate?: string;
    onRefresh?: () => void;
    onSave?: () => void;
    onCopy?: (newName: string) => Promise<void>;
    onArchive?: () => Promise<void>;
    isLoading?: boolean;
}

export function ReleaseHeader({ 
    releaseId, 
    description, 
    status, 
    requestor,
    creationDate,
    onRefresh, 
    onSave, 
    onCopy,
    onArchive,
    isLoading 
}: ReleaseHeaderProps) {
    const navigate = useNavigate();
    const [isCopyDialogOpen, setIsCopyDialogOpen] = useState(false);
    const [isArchiveDialogOpen, setIsArchiveDialogOpen] = useState(false);
    const [newReleaseName, setNewReleaseName] = useState("");
    const [isCopyLoading, setIsCopyLoading] = useState(false);
    const [isArchiveLoading, setIsArchiveLoading] = useState(false);

    const handleCopySubmit = async () => {
        if (newReleaseName.trim()) {
            setIsCopyLoading(true);
            try {
                await onCopy?.(newReleaseName);
                setIsCopyDialogOpen(false);
                setNewReleaseName("");
            } finally {
                setIsCopyLoading(false);
            }
        }
    };

    const handleArchiveSubmit = async () => {
        setIsArchiveLoading(true);
        try {
            await onArchive?.();
            setIsArchiveDialogOpen(false);
        } finally {
            setIsArchiveLoading(false);
        }
    };

    return (
        <>
            <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                    <h1 className="text-xl font-bold text-foreground">Release Info</h1>
                    <ReleaseStatusBadge status={status} />
                </div>
                    
                <div className="flex items-center gap-3">
                    <Button 
                        variant="outline" 
                        className="h-10 px-4 border-border shadow-sm text-sm font-medium gap-2"
                        onClick={() => setIsCopyDialogOpen(true)}
                    >
                        <Copy className="h-4 w-4" />
                        Copy
                    </Button>
                    <Button 
                        variant="outline" 
                        className="h-10 px-4 border-border shadow-sm text-sm font-medium gap-2"
                        onClick={onRefresh}
                        disabled={isLoading}
                    >
                        <RotateCw className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
                        Refresh
                    </Button>
                    <Button 
                        variant="default" 
                        className="h-10 px-4 shadow-sm text-sm font-medium gap-2"
                        onClick={() => navigate({ to: '/workflow/release/$id', params: { id: 'new' } })}
                    >
                        <Plus className="h-4 w-4" />
                        New Release
                    </Button>
                    <Button 
                        variant="default" 
                        className="h-10 px-4 shadow-sm text-sm font-medium gap-2"
                        onClick={onSave}
                        disabled={isLoading}
                    >
                        <Save className="h-4 w-4" />
                        Save
                    </Button>
                        
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button size="icon" variant="default" className="h-10 w-10">
                                <MoreVertical className="h-5 w-5" />
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-56">
                            <DropdownMenuItem 
                                className="gap-2 cursor-pointer"
                                onClick={() => navigate({ to: '/workflow/release/$id/compare-release', params: { id: releaseId } })}
                            >
                                Compare release
                            </DropdownMenuItem>
                            <DropdownMenuItem 
                                className="gap-2 cursor-pointer"
                                onClick={() => navigate({ to: '/workflow/release/$id/analyze-comparison', params: { id: releaseId } })}
                            >
                                Analyze Comparison
                            </DropdownMenuItem>
                            <DropdownMenuItem className="gap-2 cursor-pointer">
                                Generate Code Build
                            </DropdownMenuItem>
                            <DropdownMenuItem className="gap-2 cursor-pointer">
                                Deploy
                            </DropdownMenuItem>
                            <DropdownMenuItem 
                                className="gap-2 cursor-pointer text-destructive"
                                onClick={() => setIsArchiveDialogOpen(true)}
                            >
                                Archive
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>
            </div>

            <Dialog open={isCopyDialogOpen} onOpenChange={setIsCopyDialogOpen}>
                <DialogContent className="sm:max-w-[425px]">
                    <DialogHeader>
                        <DialogTitle className="text-lg font-semibold">Copy Release</DialogTitle>
                    </DialogHeader>
                    <DialogDescription className="sr-only">
                        Enter a name for the new release copy. Rules: Uppercase, alphanumeric and underscores only.
                    </DialogDescription>
                    
                    <div className="grid gap-6 py-4">
                        <div className="space-y-2">
                            <Label htmlFor="new-name" className="text-sm font-medium">
                                New Release Name
                            </Label>
                            <Input
                                id="new-name"
                                value={newReleaseName}
                                onChange={(e) => {
                                    const val = e.target.value.toUpperCase().replace(/[^A-Z0-9_]/g, '');
                                    setNewReleaseName(val);
                                }}
                                placeholder="Enter release name"
                                autoFocus
                                className="w-full"
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter') handleCopySubmit();
                                }}
                            />
                        </div>
                    </div>

                    <DialogFooter className="flex sm:justify-between items-center sm:space-x-4 pt-4 border-t">
                        <Button 
                            variant="ghost" 
                            onClick={() => setIsCopyDialogOpen(false)}
                            className="text-foreground hover:bg-muted"
                        >
                            Cancel
                        </Button>
                        <Button 
                            onClick={handleCopySubmit}
                            disabled={isCopyLoading || !newReleaseName.trim()}
                            className="bg-primary hover:bg-primary/90 text-primary-foreground min-w-[120px]"
                        >
                            {isCopyLoading ? (
                                <>
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                    Copying...
                                </>
                            ) : (
                                "Copy Release"
                            )}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            <Dialog open={isArchiveDialogOpen} onOpenChange={setIsArchiveDialogOpen}>
                <DialogContent className="sm:max-w-[425px]">
                    <DialogHeader>
                        <DialogTitle className="text-lg font-semibold">Archive Release</DialogTitle>
                    </DialogHeader>
                    <DialogDescription className="py-4 text-sm text-muted-foreground">
                        Are you sure you want to archive this release? This action will move the release to archive status.
                    </DialogDescription>
                    
                    <DialogFooter className="flex sm:justify-between items-center sm:space-x-4 pt-4 border-t">
                        <Button 
                            variant="ghost" 
                            onClick={() => setIsArchiveDialogOpen(false)}
                            className="text-foreground hover:bg-muted"
                        >
                            Cancel
                        </Button>
                        <Button 
                            onClick={handleArchiveSubmit}
                            disabled={isArchiveLoading}
                            className="bg-destructive hover:bg-destructive/90 text-destructive-foreground min-w-[120px]"
                        >
                            {isArchiveLoading ? (
                                <>
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                    Archiving...
                                </>
                            ) : (
                                "Archive Release"
                            )}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </>
    );
}

