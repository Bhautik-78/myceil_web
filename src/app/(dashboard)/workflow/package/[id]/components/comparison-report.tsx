"use client";

import { useState, useMemo } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { GenericDataTable } from "@/components/common/table/data-table";
import { reconciliationColumns, classicReconciliationColumns } from "./detail-columns";
import { ReconciliationInterface } from "../../types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartLegend, ChartLegendContent } from "@/components/ui/chart";
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid } from "recharts";
import { ListIcon, Table as TableIcon, BarChart3, Layout } from "lucide-react";
import { cn } from "@/lib/utils";

interface ComparisonReportProps {
    reconciliations: ReconciliationInterface[];
}

export function ComparisonReport({ reconciliations }: ComparisonReportProps) {
    const [selectedReconId, setSelectedReconId] = useState<string | null>(
        reconciliations.length > 0 ? reconciliations[0].reconId : null
    );

    const summaries = useMemo(() => {
        const groups: Record<string, ReconciliationInterface[]> = {};
        reconciliations.forEach(r => {
            if (!groups[r.reconId]) groups[r.reconId] = [];
            groups[r.reconId].push(r);
        });
        return Object.entries(groups).map(([id, items]) => ({
            id,
            label: `${items[0].formattedDate}, ${items[0].target}`,
            items
        }));
    }, [reconciliations]);

    const activeItems = useMemo(() => {
        return reconciliations.filter(r => r.reconId === selectedReconId);
    }, [reconciliations, selectedReconId]);

    // Pie Chart Data with Figma matching colors
    const pieData = useMemo(() => {
        const stats = { matched: 0, added: 0, deleted: 0, updated: 0 };
        activeItems.forEach(item => {
            stats.matched += item.matched;
            stats.added += item.added;
            stats.deleted += item.deleted;
            stats.updated += item.updated;
        });
        return [
            { name: "Added", value: stats.added, color: "#26A69A" },
            { name: "Deleted", value: stats.deleted, color: "#FF7043" },
            { name: "Updated", value: stats.updated, color: "#263238" },
            { name: "Matches", value: stats.matched, color: "#00ACC1" },
        ];
    }, [activeItems]);

    // Bar Chart colors for variety
    const barColors = ["#0277BD", "#FF7043", "#FBC02D", "#AD1457", "#26A69A", "#4E342E"];

    // Bar Chart Data by Dataset
    const datasetData = useMemo(() => {
        const groups: Record<string, number> = {};
        activeItems.forEach(item => {
            const discrepancies = item.added + item.deleted + item.updated;
            groups[item.dataset] = (groups[item.dataset] || 0) + discrepancies;
        });
        return Object.entries(groups).map(([name, count], index) => ({ 
            name, 
            count,
            fill: barColors[index % barColors.length]
        }));
    }, [activeItems, barColors]);

    // Bar Chart Data by Table (Horizontal)
    const tableData = useMemo(() => {
        return activeItems
            .map((item, index) => ({
                name: item.table,
                count: item.added + item.deleted + item.updated,
                fill: barColors[index % barColors.length]
            }))
            .sort((a, b) => b.count - a.count)
            .slice(0, 10);
    }, [activeItems, barColors]);

    const chartConfig = {
        added: { label: "Added", color: "#26A69A" },
        deleted: { label: "Deleted", color: "#FF7043" },
        updated: { label: "Updated", color: "#263238" },
        matched: { label: "Matches", color: "#00ACC1" },
    };

    return (
        <div className="flex h-full border rounded-md overflow-hidden bg-white">
            {/* Sidebar */}
            <div className="w-64 border-r bg-muted/10 flex flex-col">
                <div className="p-4 border-b flex items-center gap-2 font-semibold">
                    <ListIcon className="h-4 w-4" />
                    <span>Compare Summaries...</span>
                </div>
                <div className="flex-1 overflow-y-auto p-2 space-y-1">
                    {summaries.map((summary) => (
                        <button
                            key={summary.id}
                            onClick={() => setSelectedReconId(summary.id)}
                            className={cn(
                                "w-full text-left px-3 py-2 rounded-md text-xs transition-colors",
                                selectedReconId === summary.id
                                    ? "bg-secondary text-secondary-foreground"
                                    : "hover:bg-secondary"
                            )}
                        >
                            {summary.label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
                <Tabs defaultValue="table" className="flex flex-col h-full">
                    <div className="border-b px-4">
                        <TabsList className="bg-transparent h-12 p-0 gap-8 justify-start">
                            <TabsTrigger 
                                value="table" 
                                className="h-full rounded-none bg-transparent border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none px-0 gap-2 font-semibold"
                            >
                                <TableIcon className="h-4 w-4" />
                                Table View
                            </TabsTrigger>
                            <TabsTrigger 
                                value="chart" 
                                className="h-full rounded-none bg-transparent border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none px-0 gap-2 font-semibold"
                            >
                                <BarChart3 className="h-4 w-4" />
                                Chart View
                            </TabsTrigger>
                            <TabsTrigger 
                                value="classic" 
                                className="h-full rounded-none bg-transparent border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none px-0 gap-2 font-semibold"
                            >
                                <Layout className="h-4 w-4" />
                                Classic View
                            </TabsTrigger>
                        </TabsList>
                    </div>

                    <div className="flex-1 overflow-y-auto p-6">
                        <TabsContent value="table" className="m-0 focus-visible:outline-none space-y-4">
                            <div className="flex justify-end pt-2">
                                <button className="px-3 py-1.5 text-xs font-semibold border rounded hover:bg-muted transition-colors shadow-sm">
                                    Toggle Matches
                                </button>
                            </div>
                            <GenericDataTable 
                                columns={reconciliationColumns} 
                                data={activeItems} 
                                showDefaultActions={false}
                            />
                        </TabsContent>

                        <TabsContent value="chart" className="m-0 space-y-6 focus-visible:outline-none">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <Card className="shadow-sm border-border/50">
                                    <CardHeader className="py-4 border-b bg-muted/5">
                                        <CardTitle className="text-sm font-semibold flex items-center gap-2">
                                            <BarChart3 className="h-4 w-4 text-primary" />
                                            Compare Summary by Result Type
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent className="h-[320px] pt-6">
                                        <ChartContainer config={chartConfig} className="mx-auto aspect-square max-h-[250px]">
                                            <PieChart>
                                                <ChartTooltip cursor={false} content={<ChartTooltipContent hideLabel />} />
                                                <Pie
                                                    data={pieData}
                                                    dataKey="value"
                                                    nameKey="name"
                                                    innerRadius={60}
                                                    outerRadius={80}
                                                    strokeWidth={2}
                                                >
                                                    {pieData.map((entry, index) => (
                                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                                    ))}
                                                </Pie>
                                                <ChartLegend content={<ChartLegendContent nameKey="name" />} className="flex-wrap gap-2 justify-center mt-4" />
                                            </PieChart>
                                        </ChartContainer>
                                    </CardContent>
                                </Card>

                                <Card className="shadow-sm border-border/50">
                                    <CardHeader className="py-4 border-b bg-muted/5">
                                        <CardTitle className="text-sm font-semibold flex items-center gap-2">
                                            <BarChart3 className="h-4 w-4 text-primary" />
                                            Discrepancy Count by Dataset
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent className="h-[320px] pt-6">
                                        <ChartContainer config={{ count: { label: "Discrepancies" } }}>
                                            <BarChart data={datasetData} margin={{ top: 20 }}>
                                                <CartesianGrid vertical={false} strokeOpacity={0.2} />
                                                <XAxis dataKey="name" tickLine={false} tickMargin={10} axisLine={false} fontSize={10} />
                                                <ChartTooltip cursor={false} content={<ChartTooltipContent hideLabel />} />
                                                <Bar dataKey="count" radius={4} barSize={40} />
                                            </BarChart>
                                        </ChartContainer>
                                    </CardContent>
                                </Card>
                            </div>

                            <Card className="shadow-sm border-border/50">
                                <CardHeader className="py-4 border-b bg-muted/5">
                                    <CardTitle className="text-sm font-semibold flex items-center gap-2">
                                        <BarChart3 className="h-4 w-4 text-primary" />
                                        Discrepancy Count by Table
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="min-h-[400px] pt-6">
                                    <ChartContainer config={{ count: { label: "Discrepancies" } }}>
                                        <BarChart data={tableData} layout="vertical" margin={{ left: -20, right: 20 }}>
                                            <XAxis type="number" dataKey="count" hide />
                                            <YAxis
                                                dataKey="name"
                                                type="category"
                                                tickLine={false}
                                                tickMargin={10}
                                                axisLine={false}
                                                fontSize={10}
                                                width={180}
                                            />
                                            <ChartTooltip cursor={false} content={<ChartTooltipContent hideLabel />} />
                                            <Bar dataKey="count" radius={5} barSize={24} />
                                        </BarChart>
                                    </ChartContainer>
                                </CardContent>
                            </Card>
                        </TabsContent>

                        <TabsContent value="classic" className="m-0 focus-visible:outline-none">
                            <GenericDataTable 
                                columns={classicReconciliationColumns} 
                                data={activeItems} 
                                showDefaultActions={false}
                            />
                        </TabsContent>
                    </div>
                </Tabs>
            </div>
        </div>
    );
}
