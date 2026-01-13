"use client";

import { useEffect, useState, useMemo } from "react";
import { useParams, Link, useNavigate } from "@tanstack/react-router";
import { useAppSelector } from "@/store/hooks";
import { useReleaseById } from "@/hooks/useReleases";
import { useReleaseMutation } from "@/hooks/useReleaseMutations";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Skeleton } from "@/components/ui/skeleton";
import { DashboardHeader } from "@/components/common/layout/header";
import { CustomBreadcrumb } from "@/components/common/custom-breadcrumb";
import { ReleaseHeader } from "./components/release-header";
import { ReleaseInfoForm } from "./components/release-info-form";
import { GenericDataTable } from "@/components/common/table/data-table";
import { 
    buildColumns, 
    packageColumns, 
    logColumns, 
    scheduleColumns, 
    warningColumns, 
    reconciliationColumns, 
    restoreColumns 
} from "./components/release-columns";
import { Badge } from "@/components/ui/badge";
import { 
    AlertTriangle, 
    Download, 
    Layers, 
    Trash2, 
    Send, 
    ChevronDown, 
    Check,
    MinusSquare,
    PlusSquare,
    Users,
    ArrowRightLeft,
    ChevronUp,
    History
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { 
    DropdownMenu, 
    DropdownMenuContent, 
    DropdownMenuItem, 
    DropdownMenuTrigger,
    DropdownMenuSeparator 
} from "@/components/ui/dropdown-menu";
import { PackageAutocomplete } from "./components/package-autocomplete";
import { MigrationDialog } from "@/components/common/migration-dialog";
import { PackageInRelease, ReleaseMaintenanceBean, Release } from "../types";

export default function ReleaseDetailsPage() {
    const { id } = useParams({ from: '/_dashboard/workflow/release/$id/' });
    const navigate = useNavigate();
    const { data: bean, isLoading, error, refetch } = useReleaseById(id);
    const mutation = useReleaseMutation();
    const targetDefinitions = useAppSelector((state) => state.global.targetDefinitions);
    
    const [draftRelease, setDraftRelease] = useState<Release | null>(null);
    const [activeTab, setActiveTab] = useState("packages");
    const [packageSearch, setPackageSearch] = useState("");
    const [selectedReconId, setSelectedReconId] = useState<string | null>(null);
    const [isReconSidebarExpanded, setIsReconSidebarExpanded] = useState(true);
    
    // Row selection state
    const [selectedRowIds, setSelectedRowIds] = useState<Record<string, boolean>>({});
    const [migrationDialogOpen, setMigrationDialogOpen] = useState(false);

    useEffect(() => {
        if (bean?.releases) {
            const rel = id === 'new' 
                ? bean.releases[0] 
                : bean.releases.find((r: any) => r.releaseId === id) || bean.releases[0];
            setDraftRelease(rel);
        }
    }, [bean, id]);

    // Use current draft if available, otherwise fallback to bean extraction
    const release = draftRelease;

    const handleRefresh = async () => {
        await refetch();
    };

    const handleSave = async () => {
        if (!release || !bean) return;

        // Rule: for existing, send all data. For new, send simplified payload per docs.
        let payload: any;
        if (id === "new" || bean.mainRecordKey === "NEW") {
            const rel = release;
            payload = {
                releases: [{
                    status: rel?.status || "PENDING",
                    baselineConfigEligibilityFlag: (rel as any)?.baselineConfigEligibilityFlag || "N",
                    packages: rel?.packages || [],
                    masterReleaseId: rel?.masterReleaseId,
                    streamId: rel?.streamId,
                    description: rel?.description,
                    rowAction: "C"
                }],
                transactionType: "REL_MAINT",
                requestContext: bean.requestContext
            };
        } else {
            payload = {
                ...bean,
                releases: bean.releases.map((r: any) => r.releaseId === release.releaseId ? release : r),
                transactionType: "REL_MAINT"
            };
        }

        const result: any = await mutation.mutateAsync({ 
            endpoint: '/releaseMaint/write', 
            payload,
            successMessage: "Release saved successfully"
        });

        if (result?.releases?.[0]?.releaseId && id === 'new') {
            navigate({ to: '/workflow/release/$id', params: { id: result.releases[0].releaseId } });
        }
    };

    const handleCopy = async (newName: string) => {
        if (!release || !bean) return;

        const currentRelease = release;
        const payload = {
            ...bean,
            mainRecordKey: "NEW", // For copy, we treat it as a new creation based on current data
            releases: [{
                ...currentRelease,
                releaseId: "", // Clear ID for new release
                masterReleaseId: newName.toUpperCase(),
                status: "PENDING",
                rowAction: "C"
            }],
            transactionType: "REL_MAINT"
        };

        const result: any = await mutation.mutateAsync({ 
            endpoint: '/releaseMaint/write', 
            payload,
            successMessage: "Release copied successfully"
        });

        if (result?.releases?.[0]?.releaseId) {
            navigate({ to: '/workflow/release/$id', params: { id: result.releases[0].releaseId } });
        }
    };

    const handleArchive = async () => {
        if (!release || !bean) return;

        const payload = {
            ...bean,
            releases: bean.releases.map((r: any) => 
                r.releaseId === release.releaseId 
                    ? { ...r, status: "ARCHIVED", rowAction: "C" } 
                    : r
            ),
            transactionType: "REL_MAINT"
        };

        await mutation.mutateAsync({ 
            endpoint: '/releaseMaint/write', 
            payload,
            successMessage: "Release archived successfully"
        });
    };

    const handleFormUpdate = (updates: Partial<Release>) => {
        setDraftRelease((prev: Release | null) => {
            if (!prev) return null;
            return {
                ...prev,
                ...updates
            };
        });
    };

    const handlePull = async (option: string) => {
        if (!release || !bean) return;
        
        const payload = {
            ...bean,
            releases: bean.releases.map((r: any) => r.releaseId === release.releaseId ? release : r),
            transactionType: "PULL_REQUEST",
            pullPackageOption: option
        };

        await mutation.mutateAsync({ 
            endpoint: '/releaseMaint/write', 
            payload,
            successMessage: "Packages pulled successfully"
        });
    };

    const handleAddPackage = async (pkgData: { id: string; label: string; value: string }) => {
        if (!release || !bean) return;

        const masterPackageId = pkgData.label.split('(')[0].trim();
        const packageStatus = pkgData.label.includes('(') ? pkgData.label.split('(')[1].split(')')[0] : 'OPEN';
        
        const newPkg: Partial<PackageInRelease> = {
            packageId: pkgData.id,
            masterPackageId: masterPackageId,
            packageStatus: packageStatus,
            packageDescription: pkgData.label,
            infoString: pkgData.label,
            rowAction: 'C',
            isSelected: 'Y'
        };

        const updatedPackages = [...(release.packages || []), newPkg as PackageInRelease];
        
        const updatedRelease = {
            ...release,
            packages: updatedPackages,
            rowAction: 'C'
        };

        setDraftRelease(updatedRelease);

        // Auto-save when adding package
        const payload = {
            ...bean,
            releases: bean.releases.map((r: any) => r.releaseId === release.releaseId ? updatedRelease : r),
            transactionType: "REL_MAINT"
        };

        await mutation.mutateAsync({ 
            endpoint: '/releaseMaint/write', 
            payload,
            successMessage: "Package added successfully"
        });
    };

    const handleRemovePackages = async () => {
        if (!release || !bean || Object.keys(selectedRowIds).length === 0) return;

        const updatedPackages = release.packages.map((pkg: any, index: number) => {
            if (selectedRowIds[index]) {
                return { ...pkg, rowAction: 'D', isSelected: 'Y' };
            }
            return pkg;
        });

        const updatedRelease = {
            ...release,
            packages: updatedPackages,
            rowAction: 'C'
        };

        setDraftRelease(updatedRelease);

        const payload = {
            ...bean,
            releases: bean.releases.map((r: any) => r.releaseId === release.releaseId ? updatedRelease : r),
            transactionType: "REL_MAINT"
        };

        await mutation.mutateAsync({ 
            endpoint: '/releaseMaint/write', 
            payload,
            successMessage: "Packages removed successfully"
        });
        
        setSelectedRowIds({});
    };

    const handleAcceptProposals = async () => {
        if (!release || !bean || Object.keys(selectedRowIds).length === 0) return;

        const selectedPackageIds = Object.keys(selectedRowIds)
            .map(index => release.packages[parseInt(index)].packageId)
            .filter(Boolean) as string[];

        if (selectedPackageIds.length === 0) return;

        const payload = {
            ...bean,
            releases: bean.releases.map((r: any) => {
                if (r.releaseId !== release.releaseId) return r;
                return {
                    ...r,
                    packages: r.packages.map((pkg: any) => ({
                        ...pkg,
                        isSelected: selectedPackageIds.includes(pkg.packageId) ? "Y" : "N",
                        rowAction: selectedPackageIds.includes(pkg.packageId) ? "C" : pkg.rowAction
                    })),
                    rowAction: "C"
                };
            }),
            transactionType: "REL_MAINT"
        };

        await mutation.mutateAsync({ 
            endpoint: '/releaseMaint/write', 
            payload,
            successMessage: "Proposals accepted successfully"
        });

        setSelectedRowIds({});
    };

    const handleMigrationConfirm = async (target: string, comments: string) => {
        if (!release || !bean || Object.keys(selectedRowIds).length === 0) return;

        const selectedPackageIds = Object.keys(selectedRowIds)
            .map(index => release.packages[parseInt(index)].packageId)
            .filter(Boolean) as string[];
        
        if (selectedPackageIds.length === 0) return;

        const payload = {
            ...bean,
            releases: bean.releases.map((r: any) => {
                if (r.releaseId !== release.releaseId) return r;
                return {
                    ...r,
                    packages: r.packages.map((pkg: any) => ({
                        ...pkg,
                        isSelected: selectedPackageIds.includes(pkg.packageId) ? "Y" : "N"
                    })),
                    rowAction: "C"
                };
            }),
            migrationRequestTarget: target,
            migrationRequestComments: comments,
            transactionType: "MIG_REQUEST"
        };

        await mutation.mutateAsync({ 
            endpoint: '/releaseMaint/write', 
            payload,
            successMessage: "Migration request submitted"
        });
        
        setMigrationDialogOpen(false);
        setSelectedRowIds({});
    };

    const filteredPackages = useMemo(() => {
        if (!release?.packages) return [];
        let pkgs = release.packages;
        pkgs = pkgs.filter((p: any) => p.rowAction !== 'D');

        if (!packageSearch) return pkgs;
        const s = packageSearch.toLowerCase();
        return pkgs.filter((p: any) => 
            p.packageId.toLowerCase().includes(s) || 
            p.packageDescription.toLowerCase().includes(s) ||
            p.masterPackageId.toLowerCase().includes(s)
        );
    }, [release?.packages, packageSearch]);

    const flatLogs = useMemo(() => {
        if (!release?.logGroups) return [];
        return release.logGroups.flatMap((group: any) => 
            (group.logs || []).map((log: any) => ({ ...log, groupName: group.groupName }))
        );
    }, [release?.logGroups]);

    const filteredReconciliations = useMemo(() => {
        if (!release?.reconciliations) return [];
        const base = release.reconciliations;
        if (!selectedReconId) return base;
        return base.filter((r: any) => r.reconId === selectedReconId);
    }, [release?.reconciliations, selectedReconId]);

    // Set initial selectedReconId
    useEffect(() => {
        if (release && release.compareLogs && release.compareLogs.length > 0 && !selectedReconId) {
            setSelectedReconId(release.compareLogs[0].reconId);
        }
    }, [release, selectedReconId]);

    if (isLoading && !release) {
        return (
            <div className="flex flex-col h-screen bg-background">
                <DashboardHeader title="Release Manager">
                     <Skeleton className="h-6 w-64" />
                </DashboardHeader>
                <div className="flex-1 p-8 space-y-8">
                    <div className="flex justify-between">
                         <Skeleton className="h-10 w-48" />
                         <div className="flex gap-2">
                            <Skeleton className="h-10 w-24" />
                            <Skeleton className="h-10 w-24" />
                         </div>
                    </div>
                    <Skeleton className="h-64 w-full" />
                    <Skeleton className="h-12 w-full" />
                </div>
            </div>
        );
    }

    if (error && id !== 'new') {
        return (
            <div className="flex flex-col h-screen bg-background">
                <DashboardHeader title="Release Manager" />
                <div className="flex-1 p-6 flex flex-col items-center justify-center text-destructive">
                    <h2 className="text-lg font-bold">Error Loading Release</h2>
                    <p className="text-sm opacity-80">{(error as any).message || "Failed to load"}</p>
                    <Link to="/workflow/release" className="mt-4 text-primary hover:underline">Back to Release Manager</Link>
                </div>
            </div>
        );
    }

    if (!release && id !== 'new' && !isLoading) return null;

    const breadcrumbItems = [
        { label: "Release Manager", href: "/workflow/release" },
        { label: (id === 'new' ? "New Release" : (release?.masterReleaseId || release?.releaseId || id)).toUpperCase() }
    ];

    const selectedCount = Object.keys(selectedRowIds).length;

    return (
        <div className="flex flex-col h-screen bg-background font-sans overflow-hidden">
             <DashboardHeader title="Release Manager">
                <CustomBreadcrumb items={breadcrumbItems} />
            </DashboardHeader>

            <div className="flex-1 overflow-auto p-8 space-y-10">
                <ReleaseHeader 
                    releaseId={release?.releaseId || ""}
                    description={release?.description || ""}
                    status={release?.status || "PENDING"}
                    requestor={release?.requestor}
                    creationDate={release?.creationDateFormatted}
                    onRefresh={handleRefresh}
                    onSave={handleSave}
                    onCopy={handleCopy}
                    onArchive={handleArchive}
                    isLoading={isLoading || mutation.isPending}
                />

                <ReleaseInfoForm 
                    releaseId={release?.releaseId || ""}
                    description={release?.description || ""}
                    masterReleaseId={release?.masterReleaseId || ""}
                    streamId={release?.streamId || ""}
                    environments={bean?.streamListWork}
                    onUpdate={handleFormUpdate}
                    isNew={id === 'new' || bean?.mainRecordKey === 'NEW'}
                />

                <div className="space-y-6 pt-4">
                    <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                        <TabsList className="h-auto bg-transparent p-0 gap-8 border-b border-border w-full justify-start rounded-none">
                            <TabsTrigger 
                                value="packages" 
                                className="h-11 rounded-none bg-transparent border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none px-0 text-sm font-medium transition-all"
                            >
                                Packages
                            </TabsTrigger>
                            <TabsTrigger 
                                value="builds" 
                                className="h-11 rounded-none bg-transparent border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none px-0 text-sm font-medium transition-all"
                            >
                                Code Builds
                            </TabsTrigger>
                            <TabsTrigger 
                                value="logs" 
                                className="h-11 rounded-none bg-transparent border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none px-0 text-sm font-medium transition-all"
                            >
                                Release Log
                            </TabsTrigger>
                            <TabsTrigger 
                                value="warnings" 
                                className="h-11 rounded-none bg-transparent border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none px-0 text-sm font-medium transition-all gap-1.5"
                            >
                                Warnings
                                {release && release?.warnings?.length > 0 && (
                                    <Badge variant="destructive" className="h-4.5 min-w-4.5 px-1 py-0 flex items-center justify-center text-[10px] font-bold rounded-full">
                                        {release.warnings.length}
                                    </Badge>
                                )}
                            </TabsTrigger>
                            <TabsTrigger 
                                value="schedule" 
                                className="h-11 rounded-none bg-transparent border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none px-0 text-sm font-medium transition-all"
                            >
                                Schedule
                            </TabsTrigger>
                            <TabsTrigger 
                                value="restore" 
                                className="h-11 rounded-none bg-transparent border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none px-0 text-sm font-medium transition-all"
                            >
                                Restore Points
                            </TabsTrigger>
                            <TabsTrigger 
                                value="reconciliations" 
                                className="h-11 rounded-none bg-transparent border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none px-0 text-sm font-medium transition-all"
                            >
                                Reconciliations
                            </TabsTrigger>
                        </TabsList>

                        <div className="mt-8">
                            <TabsContent value="packages" className="mt-0 space-y-10">
                                <div className="space-y-4">
                                    <h3 className="text-xs font-semibold text-foreground/70 uppercase tracking-widest">Package Selection</h3>
                                    <div className="flex items-center gap-6">
                                        <PackageAutocomplete 
                                            onSelect={handleAddPackage} 
                                            releaseId={release?.releaseId || ""} 
                                            disabled={isLoading || mutation.isPending} 
                                        />
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <h3 className="text-lg font-semibold">Included Packages</h3>
                                        </div>
                                        <div className="gap-2">
                                            <DropdownMenu>
                                                <DropdownMenuTrigger asChild>
                                                    <Button variant="outline" className="h-10 px-4 border-border shadow-sm text-sm font-medium gap-2">
                                                        <Download className="h-4 w-4" />
                                                        Pull Packages
                                                        <ChevronDown className="h-3 w-3 opacity-50" />
                                                    </Button>
                                                </DropdownMenuTrigger>
                                                <DropdownMenuContent align="start" className="w-80">
                                                    <DropdownMenuItem className="cursor-pointer" onClick={() => handlePull('A')}>
                                                        Unassigned Only
                                                    </DropdownMenuItem>
                                                    <DropdownMenuSeparator />
                                                    <DropdownMenuItem className="cursor-pointer" onClick={() => handlePull('B')}>
                                                        Option A + Pending Deployments
                                                    </DropdownMenuItem>
                                                    <DropdownMenuSeparator />
                                                    <DropdownMenuItem className="cursor-pointer" onClick={() => handlePull('C')}>
                                                        Option A + B + Unverified Deployments (Sweep Logic)
                                                    </DropdownMenuItem>
                                                </DropdownMenuContent>
                                            </DropdownMenu>
                                            <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button 
                                                    variant="outline" 
                                                    className="h-10 px-4 border-border shadow-sm text-sm font-medium gap-2"
                                                    disabled={selectedCount === 0}
                                                    >
                                                        <Layers className="h-4 w-4" />
                                                        Package Actions
                                                        <ChevronDown className="h-3 w-3 opacity-50" />
                                                    </Button>
                                                </DropdownMenuTrigger>
                                                <DropdownMenuContent align="end" className="w-56">
                                                    <DropdownMenuItem 
                                                        className="gap-2 cursor-pointer"
                                                        onClick={() => setMigrationDialogOpen(true)}
                                                    >
                                                        <Send className="h-4 w-4" />
                                                        Migration Request
                                                    </DropdownMenuItem>
                                                    <DropdownMenuSeparator />
                                                    <DropdownMenuItem 
                                                        className="gap-2 cursor-pointer"
                                                        onClick={() => handleAcceptProposals()}
                                                    >
                                                        <Check className="h-4 w-4" />
                                                        Accept Selected Proposals
                                                    </DropdownMenuItem>
                                                    <DropdownMenuItem 
                                                        className="gap-2 cursor-pointer text-destructive"
                                                        onClick={handleRemovePackages}
                                                    >
                                                        <Trash2 className="h-4 w-4" />
                                                        Remove Selected packages
                                                    </DropdownMenuItem>
                                                </DropdownMenuContent>
                                            </DropdownMenu>
                                        </div>
                                    </div>
                                    
                                    <div className="overflow-hidden">
                                        <GenericDataTable 
                                            columns={packageColumns}
                                            data={filteredPackages}
                                            exportFileName={`packages-${release?.releaseId || 'new'}`}
                                            isLoading={isLoading}
                                            enableColumnVisibility={false}
                                            enableExport={false}
                                            enableRefresh={false}
                                            rowSelection={selectedRowIds}
                                            setRowSelection={setSelectedRowIds}
                                        />
                                    </div>
                                </div>
                            </TabsContent>

                            <TabsContent value="builds" className="mt-0 space-y-4">
                                <h3 className="text-lg font-bold text-foreground mb-4">Overview</h3>
                                <GenericDataTable 
                                    columns={buildColumns}
                                    data={release?.builds || []}
                                    exportFileName={`builds-${release?.releaseId || 'new'}`}
                                    isLoading={isLoading}
                                />
                            </TabsContent>

                            <TabsContent value="logs" className="mt-0 space-y-4">
                                <h3 className="text-lg font-bold text-foreground mb-4">Overview</h3>
                                <GenericDataTable 
                                    columns={logColumns}
                                    data={flatLogs}
                                    exportFileName={`logs-${release?.releaseId || 'new'}`}
                                    isLoading={isLoading}
                                />
                            </TabsContent>

                            <TabsContent value="warnings" className="mt-0 space-y-4">
                                <div className="flex items-center gap-2 mb-4">
                                    <AlertTriangle className="h-5 w-5 text-status-warning" />
                                    <h3 className="text-lg font-bold text-foreground">Release Warnings</h3>
                                </div>
                                <GenericDataTable 
                                    columns={warningColumns}
                                    data={release?.warnings || []}
                                    exportFileName={`warnings-${release?.releaseId || 'all'}`}
                                    isLoading={isLoading}
                                />
                            </TabsContent>

                            <TabsContent value="schedule" className="mt-0 space-y-4">
                                <h3 className="text-lg font-bold text-foreground mb-4">Overview</h3>
                                <GenericDataTable 
                                    columns={scheduleColumns}
                                    data={release?.schedule || []}
                                    exportFileName={`schedule-${release?.releaseId || 'all'}`}
                                    isLoading={isLoading}
                                />
                            </TabsContent>

                            <TabsContent value="restore" className="mt-0 space-y-4">
                                <div className="flex items-center justify-between mb-4">
                                    <div className="flex items-center gap-2">
                                        <History className="h-5 w-5 text-primary" />
                                        <h3 className="text-lg font-bold text-foreground">Restore Points</h3>
                                    </div>
                                </div>
                                <GenericDataTable 
                                    columns={restoreColumns}
                                    data={release?.restoreReleases || []}
                                    exportFileName={`restore-${release?.releaseId || 'all'}`}
                                    isLoading={isLoading}
                                />
                            </TabsContent>

                            <TabsContent value="reconciliations" className="mt-0 pt-6">
                                <div className="flex flex-row gap-8 min-h-[600px] items-start">
                                    {/* Sidebar - Fixed Width Tree */}
                                    <div className="w-[340px] shrink-0 bg-card border border-border rounded-xl shadow-sm flex flex-col overflow-hidden">
                                        <div className="p-4 border-b border-border/50 bg-secondary/5 flex items-center justify-between">
                                            <div className="flex items-center gap-2">
                                                <div 
                                                    className="cursor-pointer hover:bg-muted p-0.5 rounded transition-colors"
                                                    onClick={() => setIsReconSidebarExpanded(!isReconSidebarExpanded)}
                                                >
                                                    {isReconSidebarExpanded ? (
                                                        <MinusSquare className="h-4 w-4 text-muted-foreground" />
                                                    ) : (
                                                        <PlusSquare className="h-4 w-4 text-muted-foreground" />
                                                    )}
                                                </div>
                                                <div className="flex items-center gap-2 font-bold text-sm text-foreground">
                                                    <Users className="h-4 w-4 text-primary/70" />
                                                    <span>Reconciliation Summaries</span>
                                                </div>
                                            </div>
                                            <Button variant="ghost" size="icon" className="h-6 w-6">
                                                <ChevronUp className="h-4 w-4 text-muted-foreground" />
                                            </Button>
                                        </div>

                                        <div className={cn(
                                            "transition-all duration-300 ease-in-out overflow-y-auto",
                                            isReconSidebarExpanded ? "max-h-[600px] opacity-100 p-4" : "max-h-0 opacity-0 p-0"
                                        )}>
                                            <div className="relative pl-2 ml-2 border-l-2 border-border/40 space-y-2">
                                                {release?.compareLogs && release.compareLogs.length > 0 ? (
                                                    release.compareLogs.map((log: any) => (
                                                        <div key={log.reconId} className="relative pl-6 py-1 group">
                                                            {/* Horizontal connector line */}
                                                            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-4 h-[2px] bg-border/40" />
                                                            
                                                            <button
                                                                onClick={() => setSelectedReconId(log.reconId)}
                                                                className={cn(
                                                                    "w-full text-left p-3 rounded-xl text-[13px] transition-all border flex items-center gap-3",
                                                                    selectedReconId === log.reconId
                                                                        ? "bg-primary/5 border-primary/40 text-foreground ring-1 ring-primary/20 shadow-sm"
                                                                        : "bg-transparent border-transparent text-muted-foreground hover:bg-muted/50 hover:border-border"
                                                                )}
                                                            >
                                                                <ArrowRightLeft className={cn(
                                                                    "h-4 w-4 shrink-0 transition-colors",
                                                                    selectedReconId === log.reconId ? "text-primary" : "text-muted-foreground/40"
                                                                )} />
                                                                <div className="flex flex-col truncate">
                                                                    <span className={cn(
                                                                        "font-semibold truncate leading-tight",
                                                                        selectedReconId === log.reconId ? "text-foreground" : ""
                                                                    )}>
                                                                        {log.formattedDate}
                                                                    </span>
                                                                    <span className="text-[10px] opacity-50 font-mono mt-0.5">
                                                                        TARGET: {log.target}
                                                                    </span>
                                                                </div>
                                                            </button>
                                                        </div>
                                                    ))
                                                ) : (
                                                    null
                                                )}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Main Table Area */}
                                    <div className="overflow-hidden flex-1">
                                            <GenericDataTable 
                                                columns={reconciliationColumns}
                                                data={filteredReconciliations}
                                                exportFileName={`reconciliation-${selectedReconId || 'all'}`}
                                                isLoading={isLoading}
                                                enableColumnVisibility={false}
                                                enableExport={false}
                                                enableRefresh={false}
                                            />
                                        </div>
                                </div>
                            </TabsContent>
                        </div>
                    </Tabs>
                </div>
            </div>

            <MigrationDialog 
                open={migrationDialogOpen}
                onOpenChange={setMigrationDialogOpen}
                selectedCount={selectedCount}
                targetDefinitions={targetDefinitions || []}
                onConfirm={handleMigrationConfirm}
            />
        </div>
    );
}
