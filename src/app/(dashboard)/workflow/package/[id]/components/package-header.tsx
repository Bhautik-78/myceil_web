import { useNavigate } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { 
    Copy, 
    Plus, 
    RotateCw, 
    Save, 
    MoreVertical, 
    Camera, 
    RefreshCcw, 
    Code, 
    FileText, 
    FileSpreadsheet, 
    Archive, 
    Share2, 
    GitCompare,
    Paperclip
} from "lucide-react";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
    DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { selectRequestContext } from "@/store/slices/globalSlice";
import { fetchSnapshotInit, resetSnapshotState } from "@/store/slices/snapshotSlice";
import { MigrationDialog } from "@/components/common/migration-dialog";
import { ArchiveDialog } from "@/components/common/archive-dialog";
import { ClonePackageDialog } from "./clone-package-dialog";
import { ResetPackageDialog } from "./reset-package-dialog";
import { RefreshSnapshotsDialog } from "./refresh-snapshots-dialog";
import { SyncCodeDialog } from "./sync-code-dialog";
import { UnarchiveDialog } from "./unarchive-dialog";
import { ShareAccessDialog } from "./share-access-dialog";
import { PackageStatusBadge } from "../../components/status-ui";
import { PackageStatus } from "@/types";
import { useState } from "react";
import { toast } from "sonner";
import {PACKAGE_STATUS} from "@/lib/constants";
import { usePackageMutation } from "@/hooks/usePackageMutations";

interface PackageHeaderProps {
    packageId: string;
    packageName: string;
    status?: PackageStatus;
    onSave?: () => void;
    onClone?: (newName: string, archiveExisting: boolean) => Promise<void>;
    onReset?: () => Promise<void>;
    onRefreshSnapshots?: () => Promise<void>;
    isLoading?: boolean;
    isActionLoading?: boolean;
    isNew?: boolean;
    sourceControlList?: any[];
    userGroups?: any[];
}

export function PackageHeader({ 
    packageId, 
    status, 
    onSave, 
    onClone, 
    onReset, 
    onRefreshSnapshots, 
    isLoading, 
    isActionLoading, 
    isNew,
    sourceControlList = [],
    userGroups = []
}: PackageHeaderProps) {
    const dispatch = useAppDispatch();
    const queryClient = useQueryClient();
    const navigate = useNavigate();
    const mutation = usePackageMutation();
    
    // Selectors
    const targetDefinitions = useAppSelector((state) => state.global.targetDefinitions);
    const requestContext = useAppSelector(selectRequestContext);

    // Dialog state
    const [archiveDialogOpen, setArchiveDialogOpen] = useState(false);
    const [unarchiveDialogOpen, setUnarchiveDialogOpen] = useState(false);
    const [shareAccessDialogOpen, setShareAccessDialogOpen] = useState(false);
    const [cloneDialogOpen, setCloneDialogOpen] = useState(false);
    const [resetDialogOpen, setResetDialogOpen] = useState(false);
    const [refreshSnapshotsDialogOpen, setRefreshSnapshotsDialogOpen] = useState(false);
    const [syncCodeDialogOpen, setSyncCodeDialogOpen] = useState(false);
    const [migrationDialogOpen, setMigrationDialogOpen] = useState(false);
    
    // Internal loading state for sync code since it's not a standard package action thunk yet in terms of isActionLoading
    const [syncCodeLoading, setSyncCodeLoading] = useState(false);

    const handleTakeSnapshot = () => {
        dispatch(resetSnapshotState());
        dispatch(fetchSnapshotInit({ dataset: "XXXXXXXXXXXX", environmentTypeMode: "C2M25x" }));
        navigate({ to: `/workflow/package/${packageId}/snapshot` });
    };

    const handleRefresh = () => {
        queryClient.invalidateQueries({
            queryKey: ['package', packageId, requestContext?.environmentTypeMode]
        });
    };

    return (
        <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
                <h1 className="text-xl font-bold text-foreground">Package Info</h1>
                {status && <PackageStatusBadge status={status} />}
            </div>
                
            <div className="flex items-center gap-3">
                <Button variant="secondary" onClick={() => navigate({ to: '/workflow/package/$id', params: { id: 'new' } })}>
                    <Plus />
                    New Package
                </Button>
                <Button variant="secondary" onClick={() => setCloneDialogOpen(true)} disabled={isNew}>
                    <Copy className="h-4 w-4" />
                    Copy
                </Button>
                <Button 
                    variant="secondary" 
                    onClick={handleRefresh}
                >
                    <RotateCw />
                    Refresh
                </Button>
                <Button 
                    variant="secondary" 
                    onClick={onSave}
                    disabled={isLoading || mutation.isPending}
                    className="gap-2"
                >
                    <Save className="h-4 w-4" />
                    Save
                </Button>
                    
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button size="icon" variant="default" className="" disabled={isNew}>
                            <MoreVertical />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-56">
                        <DropdownMenuItem 
                            className="gap-2 cursor-pointer"
                            onClick={handleTakeSnapshot}
                        >
                            <Camera className="h-4 w-4" />
                            Take Snapshot
                        </DropdownMenuItem>
                        <DropdownMenuItem 
                            className="gap-2 cursor-pointer"
                            onClick={() => setRefreshSnapshotsDialogOpen(true)}
                        >
                            <RefreshCcw className="h-4 w-4" />
                            Refresh snapshot
                        </DropdownMenuItem>
                        <DropdownMenuItem 
                            className="gap-2 cursor-pointer"
                            onClick={() => setResetDialogOpen(true)}
                        >
                            <RefreshCcw className="h-4 w-4" />
                            Reset Package
                        </DropdownMenuItem>
                        <DropdownMenuItem 
                            className="gap-2 cursor-pointer"
                            onClick={() => setSyncCodeDialogOpen(true)}
                        >
                            <Code className="h-4 w-4" />
                            Sync Code
                        </DropdownMenuItem>
                        <DropdownMenuItem 
                            className="gap-2 cursor-pointer"
                            onClick={() => setMigrationDialogOpen(true)}
                        >
                            <FileText className="h-4 w-4" />
                            Migration Requests
                        </DropdownMenuItem>
                        <DropdownMenuItem className="gap-2 cursor-pointer">
                            <Paperclip className="h-4 w-4" />
                            Notes & Attachments
                        </DropdownMenuItem>
                        <DropdownMenuItem className="gap-2 cursor-pointer">
                            <FileSpreadsheet className="h-4 w-4" />
                            Generate CSV Tables
                        </DropdownMenuItem>
                        <DropdownMenuItem 
                            className="gap-2 cursor-pointer"
                            onClick={() => setCloneDialogOpen(true)}
                        >
                            <Copy className="h-4 w-4" />
                            Clone Package
                        </DropdownMenuItem>
                        {status?.toUpperCase() === PACKAGE_STATUS.ARCHIVED.toUpperCase() ? (
                            <DropdownMenuItem 
                                className="gap-2 cursor-pointer text-primary focus:text-primary"
                                onClick={() => setUnarchiveDialogOpen(true)}
                            >
                                <RotateCw className="h-4 w-4" />
                                Unarchive
                            </DropdownMenuItem>
                        ) : (
                            <DropdownMenuItem 
                                className="gap-2 cursor-pointer text-destructive focus:text-destructive"
                                onClick={() => setArchiveDialogOpen(true)}
                            >
                                <Archive className="h-4 w-4" />
                                Archive
                            </DropdownMenuItem>
                        )}
                        <DropdownMenuItem 
                            className="gap-2 cursor-pointer"
                            onClick={() => setShareAccessDialogOpen(true)}
                        >
                            <Share2 className="h-4 w-4" />
                            Share Access
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem 
                            className="gap-2 cursor-pointer"
                            onClick={() => navigate({ to: '/workflow/package/$id/compare-package', params: { id: packageId } })}
                        >
                            <GitCompare className="h-4 w-4" />
                            Compare Package
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>

                <MigrationDialog
                    open={migrationDialogOpen}
                    onOpenChange={setMigrationDialogOpen}
                    selectedCount={1}
                    targetDefinitions={targetDefinitions}
                    onConfirm={async (target, comments) => {
                        try {
                            const payload = {
                                mainRecordKey: packageId,
                                packages: [{ packageId, rowAction: "C" }],
                                migrationRequestTarget: target,
                                migrationRequestComments: comments,
                                transactionType: "MIG_REQUEST"
                            };
                            await mutation.mutateAsync({ 
                                endpoint: '/packageMaint/write', 
                                payload,
                                successMessage: `Migration request submitted for package ${packageId} to ${target}`
                            });
                        } catch (error: any) {
                            throw error;
                        }
                    }}
                />

                <ArchiveDialog 
                    open={archiveDialogOpen} 
                    onOpenChange={setArchiveDialogOpen}
                    selectedCount={1}
                    onConfirm={async () => {
                        try {
                            const payload = {
                                mainRecordKey: packageId,
                                packages: [{ packageId, rowAction: "C" }],
                                transactionType: "PKG_MAINT",
                                packageStatus: "ARCHIVED"
                            };
                            await mutation.mutateAsync({ 
                                endpoint: '/packageMaint/write', 
                                payload,
                                successMessage: `Package ${packageId} archived successfully`
                            });
                        } catch (error: any) {
                            throw error;
                        }
                    }}
                    isSinglePackage={true}
                />

                <UnarchiveDialog
                    isOpen={unarchiveDialogOpen}
                    onClose={() => setUnarchiveDialogOpen(false)}
                    onUnarchive={async () => {
                        try {
                            const payload = {
                                mainRecordKey: packageId,
                                packages: [{ packageId, rowAction: "C", status: "PENDING" }],
                                transactionType: "PKG_MAINT"
                            };
                            await mutation.mutateAsync({ 
                                endpoint: '/packageMaint/write', 
                                payload,
                                successMessage: `Package ${packageId} unarchived successfully`
                            });
                            setUnarchiveDialogOpen(false);
                        } catch (error: any) {
                            throw error;
                        }
                    }}
                    isLoading={mutation.isPending}
                />

                <ClonePackageDialog
                    isOpen={cloneDialogOpen}
                    onClose={() => setCloneDialogOpen(false)}
                    onClone={async (newName, archive) => {
                        if (onClone) {
                            await onClone(newName, archive);
                            setCloneDialogOpen(false);
                        }
                    }}
                    isLoading={isActionLoading || mutation.isPending}
                />

                <ResetPackageDialog
                    isOpen={resetDialogOpen}
                    onClose={() => setResetDialogOpen(false)}
                    onReset={async () => {
                        if (onReset) {
                            await onReset();
                            setResetDialogOpen(false);
                        }
                    }}
                    isLoading={isActionLoading || mutation.isPending}
                />

                <RefreshSnapshotsDialog
                    isOpen={refreshSnapshotsDialogOpen}
                    onClose={() => setRefreshSnapshotsDialogOpen(false)}
                    onRefresh={async () => {
                        if (onRefreshSnapshots) {
                            await onRefreshSnapshots();
                            setRefreshSnapshotsDialogOpen(false);
                        }
                    }}
                    isLoading={isActionLoading || mutation.isPending}
                />

                <SyncCodeDialog
                    isOpen={syncCodeDialogOpen}
                    onClose={() => setSyncCodeDialogOpen(false)}
                    sourceControlList={sourceControlList}
                    isLoading={syncCodeLoading}
                    onConfirm={async (sourceControlDefinition) => {
                        setSyncCodeLoading(true);
                        try {
                            const payload = {
                                mainRecordKey: packageId,
                                packages: [{ packageId, sourceControlDefinition, rowAction: "C" }],
                                transactionType: "VERSION_CONTROL",
                                sourceControlDefinition
                            };
                            await mutation.mutateAsync({ 
                                endpoint: '/packageMaint/write', 
                                payload,
                                successMessage: "Source code synced successfully"
                            });
                            setSyncCodeDialogOpen(false);
                        } catch (error: any) {
                            toast.error(error.message || "Failed to sync source code");
                        } finally {
                            setSyncCodeLoading(false);
                        }
                    }}
                />

                <ShareAccessDialog
                    isOpen={shareAccessDialogOpen}
                    onClose={() => setShareAccessDialogOpen(false)}
                    userGroups={userGroups}
                    isLoading={mutation.isPending}
                    onConfirm={async (broadCastGroup) => {
                        try {
                            const payload = {
                                mainRecordKey: packageId,
                                packages: [{ packageId, broadCastGroup, rowAction: "C" }],
                                transactionType: "PKG_MAINT"
                            };
                            await mutation.mutateAsync({ 
                                endpoint: '/packageMaint/write', 
                                payload,
                                successMessage: "Access shared successfully"
                            });
                            setShareAccessDialogOpen(false);
                        } catch (error: any) {
                            toast.error(error.message || "Failed to share access");
                        }
                    }}
                />
            </div>
        </div>
    );
}
