"use client";

import { useEffect, useState } from "react";
import { Loader2, ArrowLeft, BarChart2, CheckCircle, AlertCircle, FileX, FileSearch } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { GenericDataTable } from "@/components/common/table/data-table";
import { ColumnDef } from "@tanstack/react-table";
import axiosInstance from "@/lib/axios";
import { useAppSelector } from "@/store/hooks";
import { selectRequestContext } from "@/store/slices/globalSlice";

interface ComparisonReportProps {
    batchJobId: string;
    onBack: () => void;
}

export function ComparisonReport({ batchJobId, onBack }: ComparisonReportProps) {
    const [reportData, setReportData] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const requestContext = useAppSelector(selectRequestContext);

    useEffect(() => {
        const fetchReport = async () => {
            setLoading(true);
            try {
                const response = await axiosInstance.post('/compareMerge/read', {
                    packageId: "NO_PACKAGE",
                    batchJobId: batchJobId,
                    maxResults: 2000,
                    requestContext
                });
                setReportData(response);
            } catch (error) {
                console.error("Failed to fetch comparison report", error);
            } finally {
                setLoading(false);
            }
        };
        fetchReport();
    }, [batchJobId, requestContext]);

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center py-20">
                <Loader2 className="h-10 w-10 animate-spin text-primary opacity-50" />
                <p className="mt-4 text-muted-foreground font-medium animate-pulse">Generating comparison report...</p>
            </div>
        );
    }

    const summary = reportData?.summary?.totalSummary;

    const summaryCards = [
        { label: "Matches", value: summary?.totalMatches || 0, icon: CheckCircle, color: "text-green-500", bg: "bg-green-50" },
        { label: "Deltas", value: summary?.totalDeltas || 0, icon: AlertCircle, color: "text-amber-500", bg: "bg-amber-50" },
        { label: "Missing Source", value: summary?.totalMissingSource || 0, icon: FileX, color: "text-red-500", bg: "bg-red-50" },
        { label: "Missing Target", value: summary?.totalMissingTarget || 0, icon: FileSearch, color: "text-blue-500", bg: "bg-blue-50" },
    ];

    const datasetColumns: ColumnDef<any>[] = [
        { accessorKey: "dataset", header: "Dataset" },
        { accessorKey: "totalMatches", header: "Matches" },
        { accessorKey: "totalDeltas", header: "Deltas" },
        { accessorKey: "totalMissingSource", header: "Missing Source" },
        { accessorKey: "totalMissingTarget", header: "Missing Target" },
    ];

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <Button variant="ghost" size="icon" onClick={onBack} className="rounded-full hover:bg-muted">
                        <ArrowLeft className="h-5 w-5" />
                    </Button>
                    <h2 className="text-2xl font-bold tracking-tight">Comparison Report: {batchJobId}</h2>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {summaryCards.map((card) => (
                    <Card key={card.label} className="border-border shadow-sm overflow-hidden group hover:shadow-md transition-all">
                        <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                            <CardTitle className="text-xs font-bold uppercase tracking-widest text-muted-foreground">{card.label}</CardTitle>
                            <div className={`${card.bg} p-2 rounded-lg`}>
                                <card.icon className={`h-4 w-4 ${card.color}`} />
                            </div>
                        </CardHeader>
                        <CardContent>
                            <div className="text-3xl font-black text-foreground">{card.value}</div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <div className="space-y-4">
                <div className="flex items-center gap-2">
                    <BarChart2 className="h-5 w-5 text-primary" />
                    <h3 className="text-lg font-bold">Summary by Dataset</h3>
                </div>
                <div className="bg-card border border-border rounded-xl overflow-hidden shadow-sm">
                    <GenericDataTable 
                        columns={datasetColumns}
                        data={reportData?.summary?.summaryByDataset || []}
                        enableExport={false}
                        enableColumnVisibility={false}
                        enableRefresh={false}
                    />
                </div>
            </div>
        </div>
    );
}
