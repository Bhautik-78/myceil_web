import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { RawPackage } from "../../types";
import { PackageHeader } from "./package-header";
import { PackageInfoForm } from "./info-form";
import { GenericDataTable } from "@/components/common/table/data-table";
import { snapshotColumns, logColumns, migrationColumns } from "./detail-columns";
import {PackageStatus} from "@/types";
import { DocumentList } from "./document-list";
import { AddDocumentDialog } from "./add-document-dialog";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { releaseColumns } from "./detail-columns";
import { useState, useMemo } from "react";
import { ComparisonReport } from "./comparison-report";

interface PackageDetailViewProps {
    packageData: RawPackage;
    onAddDocument?: (message: string, file: File | null) => void;
    onSave?: () => void;
    onDeleteNote?: (noteId: string) => void;
    onClone?: (newName: string, archiveExisting: boolean) => Promise<void>;
    onReset?: () => Promise<void>;
    onRefreshSnapshots?: () => Promise<void>;
    isActionLoading?: boolean;
    isNew?: boolean;
    onUpdatePackage?: (updates: Partial<RawPackage>) => void;
}

export function PackageDetailView({ packageData,onAddDocument, onSave, onDeleteNote, onClone, onReset, onRefreshSnapshots, isActionLoading, isNew, onUpdatePackage }: PackageDetailViewProps) {
    const [releaseSearch, setReleaseSearch] = useState("");

    const filteredReleases = useMemo(() => {
        if (!packageData.relatedReleases) return [];
        if (!releaseSearch) return packageData.relatedReleases;
        const lowerSearch = releaseSearch.toLowerCase();
        return packageData.relatedReleases.filter(rel => 
            rel.externalReleaseId.toLowerCase().includes(lowerSearch) ||
            rel.pipelineInfoString.toLowerCase().includes(lowerSearch) ||
            (rel.deployMsg && rel.deployMsg.toLowerCase().includes(lowerSearch))
        );
    }, [packageData.relatedReleases, releaseSearch]);

    return (
        <div className="p-6 space-y-6">
            <PackageHeader 
                packageId={packageData.packageId} 
                packageName={packageData.masterPackageId} 
                status={packageData.status as PackageStatus}
                onSave={onSave}
                onClone={onClone}
                onReset={onReset}
                onRefreshSnapshots={onRefreshSnapshots}
                isLoading={isActionLoading}
                isActionLoading={isActionLoading}
                isNew={isNew}
            />
            
            <PackageInfoForm 
                packageId={packageData.packageId} 
                packageName={packageData.masterPackageId} 
                packageType={packageData.packageType}
                description={packageData.description}
                isNew={isNew}
                onUpdate={onUpdatePackage}
            />

            

            <div className="space-y-6">
                <Tabs defaultValue="snapshots" className="w-full">
                    <TabsList className="h-auto bg-transparent p-0 gap-8 border-b border-border w-full justify-start rounded-none">
                        <TabsTrigger 
                            value="snapshots" 
                            className="h-10 rounded-none bg-transparent border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none px-0 text-sm font-medium transition-all"
                        >
                            Snapshot Items
                        </TabsTrigger>
                        <TabsTrigger 
                            value="source" 
                            className="h-10 rounded-none bg-transparent border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none px-0 text-sm font-medium transition-all"
                        >
                            Source Code
                        </TabsTrigger>
                        <TabsTrigger 
                            value="migrations" 
                            className="h-10 rounded-none bg-transparent border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none px-0 text-sm font-medium transition-all"
                        >
                            Migration Requests
                        </TabsTrigger>
                        <TabsTrigger 
                            value="documentation" 
                            className="h-10 rounded-none bg-transparent border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none px-0 text-sm font-medium transition-all"
                        >
                            Documentation
                        </TabsTrigger>
                        <TabsTrigger 
                            value="logs" 
                            className="h-10 rounded-none bg-transparent border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none px-0 text-sm font-medium transition-all"
                        >
                            Package Log
                        </TabsTrigger>
                        <TabsTrigger 
                            value="releases" 
                            className="h-10 rounded-none bg-transparent border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none px-0 text-sm font-medium transition-all"
                        >
                            Related Releases
                        </TabsTrigger>
                        <TabsTrigger 
                            value="comparison" 
                            className="h-10 rounded-none bg-transparent border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none px-0 text-sm font-medium transition-all"
                        >
                            Comparison Report
                        </TabsTrigger>
                    </TabsList>

                    <div className="mt-6 space-y-4">
                        <TabsContent value="snapshots" className="mt-0">
                            <GenericDataTable 
                                title="Overview"
                                columns={snapshotColumns} 
                                data={packageData.snapshots || []} 
                                exportFileName={`snapshots-${packageData.packageId}`}
                                showDefaultActions={true}
                            />
                        </TabsContent>
                        
                        <TabsContent value="source" className="mt-0">
                            <div className="h-48 flex items-center justify-center text-muted-foreground border border-dashed rounded-md bg-white">
                                No source code items found.
                            </div>
                        </TabsContent>

                        <TabsContent value="migrations" className="mt-0">
                            <GenericDataTable 
                                title="Overview"
                                columns={migrationColumns} 
                                data={packageData.migrationRequests || []} 
                                exportFileName={`migrations-${packageData.packageId}`}
                                showDefaultActions={true}
                            />
                        </TabsContent>
                        
                        <TabsContent value="documentation" className="mt-0 space-y-4">
                            <div className="flex items-center justify-between mb-4">
                                <h1 className="text-[18px] font-bold text-foreground">Overview</h1>
                                {onAddDocument && (
                                    <AddDocumentDialog 
                                        onAddDocument={onAddDocument} 
                                        isLoading={isActionLoading}
                                    />
                                )}
                            </div>
                            <DocumentList notes={packageData.notes || []} onDelete={onDeleteNote} />
                        </TabsContent>

                        <TabsContent value="logs" className="mt-0">
                            <GenericDataTable 
                                title="Overview"
                                columns={logColumns} 
                                data={packageData.logs || []} 
                                exportFileName={`logs-${packageData.packageId}`}
                                showDefaultActions={true}
                            />
                        </TabsContent>

                        <TabsContent value="releases" className="mt-0 space-y-4">
                            <div className="space-y-4">
                                <h1 className="text-[18px] font-bold text-foreground">Overview</h1>
                                <div className="relative w-full max-w-[300px]">
                                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                    <Input
                                        placeholder="Search Planned Release..."
                                        value={releaseSearch}
                                        onChange={(e) => setReleaseSearch(e.target.value)}
                                        className="pl-9 h-10 bg-white border-border shadow-none"
                                    />
                                </div>
                                <GenericDataTable 
                                    columns={releaseColumns} 
                                    data={filteredReleases} 
                                    exportFileName={`releases-${packageData.packageId}`}
                                    showDefaultActions={false}
                                />
                            </div>
                        </TabsContent>

                        <TabsContent value="comparison" className="mt-0">
                            <ComparisonReport 
                                reconciliations={packageData.reconciliations || []} 
                            />
                        </TabsContent>
                    </div>
                </Tabs>
            </div>
        </div>
    );
}
