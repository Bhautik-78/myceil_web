"use client";

import { useState, useMemo } from "react";
import { DashboardHeader } from "@/components/common/layout/header";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Skeleton } from "@/components/ui/skeleton";
import { ReleaseMaintenanceBean } from "@/app/(dashboard)/workflow/release/types";
import { StreamSection } from "./stream-column"; // Importing the refactored component
import { ConsolidateReleaseForm } from "./consolidate-form";
import { Plus, AlertCircle, Search, Calendar as CalendarIcon, ChevronDown, Menu, GitBranch } from "lucide-react";
import { cn } from "@/lib/utils";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ReleaseSearchForm } from "./release-search-form";
import { ReleaseCalendar } from "./release-calendar";
import { useReleaseSearch } from "@/hooks/useReleases";
import { GenericDataTable } from "@/components/common/table/data-table";
import { releaseSearchColumns } from "../[id]/components/release-columns";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface ReleaseListProps {
    data: ReleaseMaintenanceBean | null;
    loading: boolean;
    error: string | null;
    onConsolidate: (newReleaseName: string, targetStream: string, selectedReleaseIds: string[]) => void;
}

export function ReleaseList({ data, loading, error, onConsolidate }: ReleaseListProps) {
    const [selectedReleases, setSelectedReleases] = useState<Set<string>>(new Set());
    const [activeTab, setActiveTab] = useState("management");
    const searchMutation = useReleaseSearch();
    const [searchResults, setSearchResults] = useState<any[]>([]);

    const handleReleaseSelect = (releaseId: string, selected: boolean) => {
        setSelectedReleases(prev => {
            const newSet = new Set(prev);
            if (selected) {
                newSet.add(releaseId);
            } else {
                newSet.delete(releaseId);
            }
            return newSet;
        });
    };

    const handleConsolidate = (newReleaseName: string, targetStream: string) => {
        onConsolidate(newReleaseName, targetStream, Array.from(selectedReleases));
        setSelectedReleases(new Set());
    };

    const handleAddRelease = (streamId: string) => {
        console.log("Add release to stream", streamId);
    };

    const handleSearch = async (payload: string) => {
        const result = await searchMutation.mutateAsync(payload);
        setSearchResults(result.releases || []);
    };

    const gridColumns = useMemo(() => {
        if (!data?.streamListWork) return 1;
        const streamCount = data.streamListWork.length;
        if (streamCount === 1) return 1;
        if (streamCount === 2) return 2;
        if (streamCount === 3) return 3;
        return 4; // Max 4 columns
    }, [data?.streamListWork]);

    const gridClassName = cn(
        "grid gap-4",
        gridColumns === 1 && "grid-cols-1",
        gridColumns === 2 && "grid-cols-1 md:grid-cols-2",
        gridColumns === 3 && "grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
        gridColumns >= 4 && "grid-cols-1 md:grid-cols-2 lg:grid-cols-4"
    );

    if (loading && !data) {
        return (
             <div className="flex flex-col h-screen bg-background">
                <DashboardHeader title="Release Manager">
                     <Skeleton className="h-9 w-32" />
                </DashboardHeader>
                <div className="flex-1 p-6 space-y-8">
                    <Skeleton className="h-10 w-full" />
                    <Skeleton className="h-[200px] w-full rounded-xl" />
                    <Skeleton className="h-[200px] w-full rounded-xl" />
                </div>
            </div>
        );
    }

    if (error) {
         return (
            <div className="div flex flex-col h-screen bg-background">
                <DashboardHeader title="Release Manager" />
                <div className="flex-1 p-6 flex items-center justify-center">
                    <Alert variant="destructive" className="max-w-md">
                        <AlertCircle className="h-4 w-4" />
                        <AlertDescription>{error}</AlertDescription>
                    </Alert>
                </div>
            </div>
        );
    }

    if (!data) return null;

    return (
        <div className="flex flex-col h-screen bg-background overflow-hidden font-sans px-6 ">
             {/* Main Header */}
             <div className="flex bg-background border-b h-16 items-center justify-between shrink-0 sticky top-0 z-10">
                <h1 className="text-xl font-bold tracking-tight text-foreground">Release Manager</h1>
                <Button className="font-medium">
                    <Plus className="h-4 w-4 mr-2" />
                    New Release
                </Button>
            </div>

            <div className="flex flex-col flex-1 overflow-hidden">
                <Tabs value={activeTab} onValueChange={setActiveTab} className="flex flex-col h-full">
                    
                    {/* Tabs List */}
                    <div className="bg-background">
                        <TabsList className="h-12 w-auto bg-transparent p-0 gap-8 rounded-none border-b-0">
                            <TabsTrigger 
                                value="management"
                                className="relative h-12 !shadow-none rounded-none border-b-2 border-transparent bg-transparent px-1 pb-0 pt-0 font-medium text-muted-foreground shadow-none transition-none data-[state=active]:border-primary data-[state=active]:text-foreground data-[state=active]:bg-transparent hover:text-foreground"
                            >
                                Release Management
                            </TabsTrigger>
                            <TabsTrigger 
                                value="search"
                                className="relative h-12 !shadow-none rounded-none border-b-2 border-transparent bg-transparent px-1 pb-0 pt-0 font-medium text-muted-foreground shadow-none transition-none data-[state=active]:border-primary data-[state=active]:text-foreground data-[state=active]:bg-transparent hover:text-foreground"
                            >
                                Search
                            </TabsTrigger>
                            <TabsTrigger 
                                value="calendar"
                                className="relative h-12 !shadow-none rounded-none border-b-2 border-transparent bg-transparent px-1 pb-0 pt-0 font-medium text-muted-foreground shadow-none transition-none data-[state=active]:border-primary data-[state=active]:text-foreground data-[state=active]:bg-transparent hover:text-foreground"
                            >
                                Calendar
                            </TabsTrigger>
                        </TabsList>
                    </div>

                    <div className="flex-1 overflow-auto bg-background mt-4">
                         <TabsContent value="management" className="h-full mt-0 border-0 space-y-6">
                            
                            {/* Filter Bar */}
                            <div className="flex items-center justify-between mb-8">
                                <h2 className="text-lg font-bold text-foreground">
                                    {data?.currentPipelineBean?.displayText || "Releases"}
                                </h2>
                                <div className="flex items-center gap-2">
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <Button variant="outline" size="sm" className="h-9 px-3 text-sm font-medium border-border/60 gap-2 bg-secondary/50">
                                                <Menu className="h-4 w-4" />
                                                Max Display: 10
                                                <ChevronDown className="h-4 w-4 opacity-50" />
                                            </Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent align="end" className="w-[180px]">
                                            <DropdownMenuItem>10 Releases</DropdownMenuItem>
                                            <DropdownMenuItem>25 Releases</DropdownMenuItem>
                                            <DropdownMenuItem>50 Releases</DropdownMenuItem>
                                            <DropdownMenuItem>75 Releases</DropdownMenuItem>
                                            <DropdownMenuItem>All</DropdownMenuItem>
                                        </DropdownMenuContent>
                                    </DropdownMenu>

                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <Button variant="outline" size="sm" className="h-9 px-3 text-sm font-medium border-border/60 gap-2 bg-secondary/50 uppercase">
                                                <GitBranch className="h-4 w-4" />
                                                {data?.currentPipelineBean?.id || "N/A"}
                                                <ChevronDown className="h-4 w-4 opacity-50" />
                                            </Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent align="end" className="w-[180px]">
                                            <DropdownMenuItem>C2M Main</DropdownMenuItem>
                                            <DropdownMenuItem>CCS Main</DropdownMenuItem>
                                            <DropdownMenuItem>Maximo Main</DropdownMenuItem>
                                            <DropdownMenuItem>OIC Main</DropdownMenuItem>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                </div>
                            </div>

                            <div className={cn(
                                "overflow-hidden transition-all duration-300 ease-in-out",
                                selectedReleases.size > 0 ? "max-h-40 opacity-100 mb-6" : "max-h-0 opacity-0 mb-0"
                            )}>
                                {data?.streamListWork && (
                                    <ConsolidateReleaseForm
                                        streams={data.streamListWork}
                                        selectedReleaseCount={selectedReleases.size}
                                        onConsolidate={handleConsolidate}
                                    />
                                )}
                            </div>

                            {/* Stream Sections Stack/Grid */}
                            <div className={cn(gridClassName, "pb-12")}>
                                {data?.streamListWork?.map((stream) => (
                                    <StreamSection
                                        key={stream.streamId}
                                        stream={stream}
                                        selectedReleases={selectedReleases}
                                        onReleaseSelect={handleReleaseSelect}
                                        onAddRelease={handleAddRelease}
                                    />
                                ))}
                            </div>
                        </TabsContent>

                        <TabsContent value="search" className="mt-0 h-full overflow-hidden pt-6">
                             <div className="flex h-full gap-4 overflow-hidden items-start">
                                {/* Search Sidebar */}
                                <div className="w-60 shrink-0 h-full overflow-y-auto pr-2 pb-8 scrollbar-hide">
                                    <ReleaseSearchForm onSearch={handleSearch} isLoading={searchMutation.isPending} />
                                </div>

                                {/* Results Area */}
                                <div className="flex-1 h-full overflow-y-auto pb-8 space-y-6 pr-2">
                                    <div className="flex items-center justify-between">
                                        <div className="space-y-1">
                                            <h3 className="text-xl font-bold text-foreground">Search Results</h3>
                                            <p className="text-sm text-muted-foreground">Find and manage releases across all pipelines</p>
                                        </div>
                                        {searchResults.length > 0 && (
                                            <div className="text-sm  text-primary bg-primary/10 border border-primary/20 px-4 py-1.5 rounded-full ring-4 ring-primary/5">
                                                {searchResults.length} RELEASES FOUND
                                            </div>
                                        )}
                                    </div>
                                    
                                    {searchResults.length > 0 ? (
                                        <div className="overflow-hidden min-h-[500px]">
                                            <GenericDataTable 
                                                columns={releaseSearchColumns}
                                                data={searchResults}
                                                exportFileName="release-search-results"
                                                isLoading={searchMutation.isPending}
                                                enableExport={false}
                                                enableRefresh={false}
                                                enableColumnVisibility={false}

                                            />
                                        </div>
                                    ) : (
                                        <div className="flex flex-col items-center justify-center py-32 bg-secondary/5 border-2 border-dashed border-border/40 rounded-[2rem] text-muted-foreground gap-5">
                                            <div className="h-20 w-20 bg-background rounded-3xl flex items-center justify-center shadow-xl border border-border/50 rotate-3 transition-transform hover:rotate-0">
                                                <Search className="h-10 w-10 text-primary/40" />
                                            </div>
                                            <div className="text-center space-y-1">
                                                <p className="font-bold text-foreground text-lg">No Results to Display</p>
                                                <p className="text-sm max-w-[280px] mx-auto opacity-70">Apply filters on the left to discover specific releases and packages.</p>
                                            </div>
                                        </div>
                                    )}
                                </div>
                             </div>
                        </TabsContent>

                        <TabsContent value="calendar" className="mt-0 h-full overflow-hidden">
                            <div className="h-[calc(100vh-180px)] pt-6">
                                <ReleaseCalendar releases={data.releases || []} />
                            </div>
                        </TabsContent>
                    </div>
                </Tabs>
            </div>
        </div>
    );
}
