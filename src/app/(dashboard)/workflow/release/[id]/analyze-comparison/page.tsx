"use client";

import { useParams } from "@tanstack/react-router";
import { useReleaseById } from "@/hooks/useReleases";
import { DashboardHeader } from "@/components/common/layout/header";
import { CustomBreadcrumb } from "@/components/common/custom-breadcrumb";
import { Skeleton } from "@/components/ui/skeleton";
import { useState, useMemo } from "react";
import { ReleaseStatusBadge } from "../../components/status-badge";
import { User, Calendar, FileText, Info, RefreshCw, CalendarIcon, Loader2 } from "lucide-react";
import { BatchJobList } from "./components/batch-job-list";
import { ComparisonReport } from "./components/comparison-report";
import { CompareJob } from "../../types";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";
import { Input } from "@/components/ui/input";

export default function AnalyzeComparisonPage() {
    const { id } = useParams({ from: '/_dashboard/workflow/release/$id/analyze-comparison' });
    const { data: bean, isLoading, refetch } = useReleaseById(id);
    const [selectedJob, setSelectedJob] = useState<CompareJob | null>(null);

    // Form state (synced with design but mostly for display/future use as per screenshot)
    const [selectedEnvironment, setSelectedEnvironment] = useState<string>('');
    const [scheduleDate, setScheduleDate] = useState<Date>(new Date());
    const [numberOfThreads, setNumberOfThreads] = useState<number>(0);

    const release = useMemo(() => {
        if (!bean?.releases) return null;
        return bean.releases.find((r: any) => r.releaseId === id) || bean.releases[0];
    }, [bean, id]);

    const breadcrumbItems = [
        { label: "Release Manager", href: "/workflow/release" },
        { label: (release?.masterReleaseId || id).toUpperCase(), href: `/workflow/release/${id}` },
        { label: "Analyze Comparison" }
    ];

    if (isLoading && !release) {
        return (
            <div className="flex flex-col h-screen bg-background">
                <DashboardHeader title="Release Manager">
                     <Skeleton className="h-6 w-64" />
                </DashboardHeader>
                <div className="flex-1 p-8 space-y-8">
                    <Skeleton className="h-12 w-48" />
                    <Skeleton className="h-64 w-full" />
                </div>
            </div>
        );
    }

    const environments = bean?.environmentListWork || [];

    return (
        <div className="flex flex-col h-screen bg-background font-sans overflow-hidden">
             <DashboardHeader title="Release Manager">
                <CustomBreadcrumb items={breadcrumbItems} />
            </DashboardHeader>

            <div className="flex-1 overflow-auto p-8 space-y-10">
                {!selectedJob ? (
                    <div className="flex flex-col gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <div className="flex items-center justify-between">
                            <h1 className="text-3xl font-black text-foreground tracking-tight">Comparison Analyzer & Data Merge</h1>
                            <Button 
                                variant="outline" 
                                size="sm" 
                                className="gap-2 h-10 px-4 border-border shadow-sm font-medium"
                                onClick={() => refetch()}
                            >
                                <RefreshCw className={cn("h-4 w-4", isLoading && "animate-spin")} />
                                Refresh
                            </Button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                            <div className="bg-card border border-border rounded-xl p-5 shadow-sm space-y-3">
                                <div className="flex items-center gap-2.5 text-muted-foreground">
                                    <FileText className="h-4 w-4" />
                                    <span className="text-xs font-bold uppercase tracking-wider">Status</span>
                                </div>
                                <div className="flex items-center">
                                    <ReleaseStatusBadge status={release?.status || ""} />
                                </div>
                            </div>

                            <div className="bg-card border border-border rounded-xl p-5 shadow-sm space-y-3">
                                <div className="flex items-center gap-2.5 text-muted-foreground">
                                    <User className="h-4 w-4" />
                                    <span className="text-xs font-bold uppercase tracking-wider">Requestor</span>
                                </div>
                                <p className="text-sm font-semibold text-foreground truncate">{release?.requestor || "N/A"}</p>
                            </div>

                            <div className="bg-card border border-border rounded-xl p-5 shadow-sm space-y-3">
                                <div className="flex items-center gap-2.5 text-muted-foreground">
                                    <FileText className="h-4 w-4" />
                                    <span className="text-xs font-bold uppercase tracking-wider">Master Release</span>
                                </div>
                                <p className="text-sm font-semibold text-foreground truncate">{release?.masterReleaseId || "N/A"}</p>
                            </div>

                            <div className="bg-card border border-border rounded-xl p-5 shadow-sm space-y-3">
                                <div className="flex items-center gap-2.5 text-muted-foreground">
                                    <Calendar className="h-4 w-4" />
                                    <span className="text-xs font-bold uppercase tracking-wider">Date Created</span>
                                </div>
                                <p className="text-sm font-semibold text-foreground truncate">{release?.creationDateFormatted || "N/A"}</p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 bg-card border border-border rounded-xl p-6 shadow-sm">
                            <div className="space-y-3">
                                <Label className="text-sm font-semibold text-foreground/80">Environment to Compare</Label>
                                <Select value={selectedEnvironment} onValueChange={setSelectedEnvironment}>
                                    <SelectTrigger className="h-11 bg-background border-border">
                                        <SelectValue placeholder="Select environment" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {environments.map((env: any) => (
                                            <SelectItem key={env.environmentName} value={env.environmentName}>
                                                {env.displayText || env.environmentName}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="space-y-3">
                                <Label className="text-sm font-semibold text-foreground/80">Date Format</Label>
                                <Popover>
                                    <PopoverTrigger asChild>
                                        <Button
                                            variant="outline"
                                            className={cn(
                                                "w-full h-11 justify-start text-left font-normal bg-background border-border",
                                                !scheduleDate && "text-muted-foreground"
                                            )}
                                        >
                                            <CalendarIcon className="mr-2 h-4 w-4 text-primary/70" />
                                            {scheduleDate ? format(scheduleDate, "PPP") : <span>Pick a date</span>}
                                        </Button>
                                    </PopoverTrigger>
                                    <PopoverContent className="w-auto p-0" align="start">
                                        <CalendarComponent
                                            mode="single"
                                            selected={scheduleDate}
                                            onSelect={(d: Date | undefined) => d && setScheduleDate(d)}
                                            required
                                        />
                                    </PopoverContent>
                                </Popover>
                            </div>

                            <div className="space-y-3">
                                <Label className="text-sm font-semibold text-foreground/80">Number of Threads</Label>
                                <Input 
                                    type="number" 
                                    value={numberOfThreads} 
                                    onChange={(e) => setNumberOfThreads(parseInt(e.target.value) || 0)}
                                    className="h-11 bg-background border-border"
                                />
                            </div>
                        </div>

                        <Alert className="bg-primary/5 border-primary/20 rounded-xl py-4 shadow-sm">
                            <div className="flex items-start gap-3">
                                <Info className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                                <AlertDescription className="text-[13px] text-foreground leading-relaxed">
                                    Upon the successful completion of a Comparison batch, you may choose the batch instance below to perform your analysis and merge. Please choose from the list below. If the list is empty, then please submit a Compare request before proceeding.
                                </AlertDescription>
                            </div>
                        </Alert>

                        <BatchJobList 
                            jobs={release?.compareJobs || []} 
                            onJobClick={setSelectedJob}
                            isLoading={isLoading}
                        />
                    </div>
                ) : (
                    <ComparisonReport 
                        batchJobId={selectedJob.batchJobId} 
                        onBack={() => setSelectedJob(null)}
                    />
                )}
            </div>
        </div>
    );
}
