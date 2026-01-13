"use client";

import { useEffect, useState, useCallback } from "react";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { CalendarIcon, Loader2, RefreshCw } from "lucide-react";
import { RawPackage } from "@/app/(dashboard)/workflow/package/types";
import { PackageQuickInfo } from "./package-quick-info";
import { PackageAutocomplete } from "./package-autocomplete";
import { toast } from "sonner";
import { useNavigate } from "@tanstack/react-router";

interface Environment {
    environmentName: string;
    displayText: string;
    environmentType: string;
}

interface ComparePackageFormProps {
    packageId: string;
    selectedPackage: RawPackage | null;
}

export function ComparePackageForm({ packageId, selectedPackage }: ComparePackageFormProps) {
    const navigate = useNavigate();
    
    // Local state
    const [environments, setEnvironments] = useState<Environment[]>([]);
    const [loadingEnvs, setLoadingEnvs] = useState(false);
    const [compareBasis, setCompareBasis] = useState<'E' | 'P'>('E');
    const [selectedEnvironment, setSelectedEnvironment] = useState<string>('');
    const [selectedPackageToCompare, setSelectedPackageToCompare] = useState<{id: string, label: string} | null>(null);
    const [scheduleDate, setScheduleDate] = useState<Date>(new Date());
    const [numberOfThreads, setNumberOfThreads] = useState<number>(0);
    const [comparing, setComparing] = useState(false);

    const fetchEnvs = useCallback(async () => {
        setLoadingEnvs(true);
        try {
            const response = await fetch('https://demo1001.myceli.com/mmmWeb/app/envMaint/read', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    requestContext: {
                        isBatch: false,
                        isDebugMode: false,
                        contextUser: "rchavan@myceli.com", // This should ideally come from auth, but using hardcoded as per docs for now or from global state if available
                        environmentTypeMode: "C2M25x"
                    }
                })
            });
            const data = await response.json();
            if (data.environments) {
                setEnvironments(data.environments);
            }
        } catch (error) {
            console.error("Failed to fetch environments", error);
            toast.error("Failed to load environments");
        } finally {
            setLoadingEnvs(false);
        }
    }, []);

    useEffect(() => {
        fetchEnvs();
    }, [fetchEnvs]);

    const handlePerformComparison = async () => {
        if (compareBasis === 'E' && !selectedEnvironment) {
            toast.error("Please select an environment to compare");
            return;
        }
        if (compareBasis === 'P' && !selectedPackageToCompare) {
            toast.error("Please select a package to compare");
            return;
        }

        setComparing(true);
        try {
            const payload = {
                mainRecordKey: packageId,
                packages: [selectedPackage],
                transactionType: "COMPARE",
                processingOption: "B",
                scheduleDateTime: scheduleDate.toISOString(),
                numberOfThreads: numberOfThreads,
                suppressMatches: "N",
                retainMatches: "Y",
                requestContext: {
                    isBatch: false,
                    isDebugMode: false,
                    contextUser: "rchavan@myceli.com",
                    environmentTypeMode: "C2M25x"
                },
                ...(compareBasis === 'E' ? { comparisonEnvironment: selectedEnvironment } : { comparisonPackageId: selectedPackageToCompare?.id })
            };

            const response = await fetch('https://demo1001.myceli.com/mmmWeb/app/packageMaint/write', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            if (!response.ok) throw new Error("Failed to perform comparison");
            
            toast.success("Comparison job started successfully");
            navigate({ to: '/workflow/package/$id', params: { id: packageId } });
        } catch (error: any) {
            toast.error(error.message || "Failed to start comparison");
        } finally {
            setComparing(false);
        }
    };

    if (!selectedPackage) return null;

    return (
        <div className="flex flex-col gap-6">
            <div className="flex items-center justify-between">
                <h1 className="text-xl font-semibold text-foreground">Compare Package</h1>
                <Button 
                    variant="outline" 
                    size="sm" 
                    className="gap-2"
                    onClick={fetchEnvs}
                >
                    <RefreshCw className={cn("h-4 w-4", loadingEnvs && "animate-spin")} />
                    Refresh
                </Button>
            </div>

            <PackageQuickInfo packageData={selectedPackage} />

            <div className="bg-card rounded-lg p-0">
                <div className="pb-4 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                    <div className="space-y-2">
                        <Label>Compare Basis</Label>
                        <Select value={compareBasis} onValueChange={(v) => setCompareBasis(v as 'E' | 'P')}>
                            <SelectTrigger>
                                <SelectValue placeholder="Configuration" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="E">Compare To Environment Definition</SelectItem>
                                <SelectItem value="P">Compare To Another Package</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="space-y-2">
                        <Label>
                            {compareBasis === 'E' ? "Environment Definition to Compare" : "Package to Compare"}
                        </Label>
                        {compareBasis === 'E' ? (
                            <Select value={selectedEnvironment} onValueChange={setSelectedEnvironment}>
                                <SelectTrigger>
                                    <SelectValue placeholder="Configuration" />
                                </SelectTrigger>
                                <SelectContent>
                                    {environments.map((env) => (
                                        <SelectItem key={env.environmentName} value={env.environmentName}>
                                            {env.displayText}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        ) : (
                            <PackageAutocomplete onSelect={setSelectedPackageToCompare} />
                        )}
                    </div>

                    <div className="space-y-2">
                        <Label>Date Format</Label>
                        <Popover>
                            <PopoverTrigger asChild>
                                <Button
                                    variant="outline"
                                    className={cn(
                                        "w-full justify-start text-left font-normal",
                                        !scheduleDate && "text-muted-foreground"
                                    )}
                                >
                                    <CalendarIcon className="mr-2 h-4 w-4" />
                                    {scheduleDate ? format(scheduleDate, "PPP") : <span>Pick a date</span>}
                                </Button>
                            </PopoverTrigger>
                                    <PopoverContent className="w-auto overflow-hidden p-0" align="start">

                                <Calendar
                                    mode="single"
                                    selected={scheduleDate}
                                    onSelect={(d: Date) => d && setScheduleDate(d)}
                                    disabled={{ before: new Date() }}
                                    required
                                />
                            </PopoverContent>
                        </Popover>
                    </div>

                    <div className="space-y-2">
                        <Label>Number of Threads</Label>
                        <Input 
                            type="number" 
                            value={numberOfThreads} 
                            onChange={(e) => setNumberOfThreads(parseInt(e.target.value) || 0)}
                        />
                    </div>
                </div>

                <div className="flex justify-end">
                    <Button 
                        className="px-6"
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
        </div>
    );
}
