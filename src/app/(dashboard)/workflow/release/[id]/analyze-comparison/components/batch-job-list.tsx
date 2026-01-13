"use client";

import { ColumnDef } from "@tanstack/react-table";
import { CompareJob } from "../../types";
import { GenericDataTable } from "@/components/common/table/data-table";
import { Search, Calendar } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useState, useMemo } from "react";

interface BatchJobListProps {
    jobs: CompareJob[];
    onJobClick: (job: CompareJob) => void;
    isLoading?: boolean;
}

export function BatchJobList({ jobs, onJobClick, isLoading }: BatchJobListProps) {
    const [search, setSearch] = useState("");

    const filteredJobs = useMemo(() => {
        if (!search) return jobs;
        const s = search.toLowerCase();
        return jobs.filter(j => 
            j.batchJobId.toLowerCase().includes(s) || 
            j.compareTarget.toLowerCase().includes(s)
        );
    }, [jobs, search]);

    const columns: ColumnDef<CompareJob>[] = [
        {
            accessorKey: "batchJobId",
            header: "Compare Batch Job Id",
            cell: ({ row }) => (
                <div 
                    className="font-bold text-foreground hover:text-primary cursor-pointer transition-colors"
                    onClick={() => onJobClick(row.original)}
                >
                    {row.getValue("batchJobId")}
                </div>
            )
        },
        {
            accessorKey: "compareTarget",
            header: "Compare Target",
            cell: ({ row }) => (
                <div className="text-muted-foreground font-medium">
                    {row.getValue("compareTarget")}
                </div>
            )
        },
        {
            accessorKey: "dateCompared",
            header: "Date Compared",
            cell: ({ row }) => (
                <div className="flex items-center gap-2 text-muted-foreground italic">
                    <Calendar className="h-4 w-4 opacity-50" />
                    {row.getValue("dateCompared")}
                </div>
            )
        }
    ];

    return (
        <div className="space-y-6">
            <div className="relative max-w-sm">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input 
                    placeholder="Search batch jobs..." 
                    className="pl-9 h-11 bg-background border-border focus:ring-primary/20"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </div>

            <div className="bg-card border border-border rounded-xl overflow-hidden shadow-sm">
                <GenericDataTable 
                    columns={columns}
                    data={filteredJobs}
                    isLoading={isLoading}
                    enableExport={false}
                    enableColumnVisibility={false}
                    enableRefresh={false}
                />
            </div>
        </div>
    );
}
