"use client";

import { useParams } from "@tanstack/react-router";
import { useReleaseById } from "@/hooks/useReleases";
import { DashboardHeader } from "@/components/common/layout/header";
import { CustomBreadcrumb } from "@/components/common/custom-breadcrumb";
import { Skeleton } from "@/components/ui/skeleton";
import { CompareReleaseForm } from "./components/compare-release-form";
import { useMemo } from "react";
import { ReleaseStatusBadge } from "../../components/status-badge";
import { User, Calendar, FileText } from "lucide-react";

export default function CompareReleasePage() {
    const { id } = useParams({ from: '/_dashboard/workflow/release/$id/compare-release' });
    const { data: bean, isLoading, refetch } = useReleaseById(id);

    const release = useMemo(() => {
        if (!bean?.releases) return null;
        return bean.releases.find((r: any) => r.releaseId === id) || bean.releases[0];
    }, [bean, id]);

    const breadcrumbItems = [
        { label: "Release Manager", href: "/workflow/release" },
        { label: (release?.masterReleaseId || id).toUpperCase(), href: `/workflow/release/${id}` },
        { label: "Compare Release" }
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

    return (
        <div className="flex flex-col h-screen bg-background font-sans overflow-hidden">
             <DashboardHeader title="Release Manager">
                <CustomBreadcrumb items={breadcrumbItems} />
            </DashboardHeader>

            <div className="flex-1 overflow-auto p-8 space-y-10">
                <div className="flex flex-col gap-6">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <h1 className="text-3xl font-extrabold text-foreground tracking-tight">Compare Release</h1>
                        </div>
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

                    <CompareReleaseForm 
                        releaseId={id}
                        release={release}
                        bean={bean}
                        onRefresh={() => refetch()}
                    />
                </div>
            </div>
        </div>
    );
}
