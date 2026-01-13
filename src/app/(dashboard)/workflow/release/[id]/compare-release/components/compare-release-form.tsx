"use client";

import { useState } from "react";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { CalendarIcon, Loader2, RefreshCw } from "lucide-react";
import { toast } from "sonner";
import { useNavigate } from "@tanstack/react-router";
import { Release, ReleaseMaintenanceBean } from "../../types";
import { useReleaseMutation } from "@/hooks/useReleaseMutations";

interface CompareReleaseFormProps {
    releaseId: string;
    release: Release | null;
    bean: ReleaseMaintenanceBean | null;
    onRefresh?: () => void;
}

export function CompareReleaseForm({ releaseId, release, bean, onRefresh }: CompareReleaseFormProps) {
    const navigate = useNavigate();
    const mutation = useReleaseMutation();
    
    // Local state
    const [selectedEnvironment, setSelectedEnvironment] = useState<string>('');
    const [scheduleDate, setScheduleDate] = useState<Date>(new Date());
    const [numberOfThreads, setNumberOfThreads] = useState<number>(1);
    const [comparing, setComparing] = useState(false);

    const handlePerformComparison = async () => {
        if (!selectedEnvironment) {
            toast.error("Please select an environment to compare");
            return;
        }

        setComparing(true);
        try {
            const payload = {
                ...bean,
                releases: [release],
                transactionType: "COMPARE",
                processingOption: "B",
                scheduleDateTime: scheduleDate.toISOString(),
                numberOfThreads: numberOfThreads,
                comparisonEnvironment: selectedEnvironment,
            };

            const result: any = await mutation.mutateAsync({ 
                endpoint: '/releaseMaint/write', 
                payload,
                successMessage: "Comparison job started successfully"
            });

            if (result?.batchJobId) {
                toast.success(`Batch Job ID: ${result.batchJobId}`);
            }
            
            navigate({ to: '/workflow/release/$id', params: { id: releaseId } });
        } catch (error: any) {
            // Error handling is partly covered by useReleaseMutation toast
        } finally {
            setComparing(false);
        }
    };

    if (!release) return null;

    const environments = bean?.environmentListWork || [];

    return (
        <div className="flex flex-col gap-8 bg-card border border-border rounded-xl p-8 shadow-sm">
            <div className="flex items-center justify-between border-b border-border pb-6">
                <div>
                    <h2 className="text-xl font-bold text-foreground">Compare Release</h2>
                    <p className="text-sm text-muted-foreground mt-1">Configure and start a comparison job</p>
                </div>
                <Button 
                    variant="outline" 
                    size="sm" 
                    className="gap-2 h-9 px-4 border-border hover:bg-muted"
                    onClick={onRefresh}
                >
                    <RefreshCw className={cn("h-4 w-4", !bean && "animate-spin")} />
                    Refresh
                </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="space-y-3">
                    <Label className="text-sm font-semibold text-foreground/80">Environment to Compare</Label>
                    <Select value={selectedEnvironment} onValueChange={setSelectedEnvironment}>
                        <SelectTrigger className="h-11 bg-background border-border hover:border-primary/50 transition-colors">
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
                                    "w-full h-11 justify-start text-left font-normal bg-background border-border hover:border-primary/50 transition-colors",
                                    !scheduleDate && "text-muted-foreground"
                                )}
                            >
                                <CalendarIcon className="mr-2 h-4 w-4 text-primary/70" />
                                {scheduleDate ? format(scheduleDate, "PPP") : <span>Pick a date</span>}
                            </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0 border-border" align="start">
                            <Calendar
                                mode="single"
                                selected={scheduleDate}
                                onSelect={(d: Date | undefined) => d && setScheduleDate(d)}
                                disabled={{ before: new Date() }}
                                required
                                className="rounded-md border-0"
                            />
                        </PopoverContent>
                    </Popover>
                </div>

                <div className="space-y-3">
                    <Label className="text-sm font-semibold text-foreground/80">Number of Threads</Label>
                    <Input 
                        type="number" 
                        value={numberOfThreads} 
                        onChange={(e) => setNumberOfThreads(parseInt(e.target.value) || 1)}
                        className="h-11 bg-background border-border hover:border-primary/50 transition-colors"
                        min={1}
                        max={99}
                    />
                </div>
            </div>

            <div className="flex justify-end pt-6 border-t border-border mt-4">
                <Button 
                    className="h-11 px-8 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold shadow-lg shadow-primary/20 transition-all active:scale-95"
                    onClick={handlePerformComparison}
                    disabled={comparing}
                >
                    {comparing ? (
                        <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Performing Comparison...
                        </>
                    ) : (
                        "Perform Comparison"
                    )}
                </Button>
            </div>
        </div>
    );
}
