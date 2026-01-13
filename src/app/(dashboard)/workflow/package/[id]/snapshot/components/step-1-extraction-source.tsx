import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { 
    updateForm, 
    setStep, 
    fetchSnapshotInit,
    searchDatasets
} from "@/store/slices/snapshotSlice";
import { Label } from "@/components/ui/label";
import { 
    Select, 
    SelectContent, 
    SelectItem, 
    SelectTrigger, 
    SelectValue 
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { Command, CommandEmpty, CommandGroup, CommandList, CommandItem } from "@/components/ui/command";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Check, ChevronsUpDown, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

export function Step1ExtractionSource() {
    const dispatch = useAppDispatch();
    const { 
        environments, 
        sourceEnvironment, 
        selectedDataset, 
        loading,
        searching,
        searchResults
    } = useAppSelector((state) => state.snapshot);
    
    const [datasetOpen, setDatasetOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");

    const highlightMatch = (text: string, query: string) => {
        if (!query) return text;
        const parts = text.split(new RegExp(`(${query})`, 'gi'));
        return (
            <span>
                {parts.map((part, i) => (
                    part.toLowerCase() === query.toLowerCase() ? (
                        <span key={i} className="font-bold text-[#84B824]">{part}</span>
                    ) : (
                        <span key={i}>{part}</span>
                    )
                ))}
            </span>
        );
    };

    useEffect(() => {
        let promise: any;
        const delayDebounceFn = setTimeout(() => {
            if (searchTerm.length >= 1 && !selectedDataset) {
                promise = dispatch(searchDatasets({ 
                    term: searchTerm, 
                    environmentTypeMode: "C2M25x" 
                }));
                if (!datasetOpen) setDatasetOpen(true);
            }
        }, 300);
        return () => {
            clearTimeout(delayDebounceFn);
            if (promise) promise.abort();
        };
    }, [searchTerm, dispatch, selectedDataset, datasetOpen]);

    const handleContinue = async () => {
        if (selectedDataset) {
            await dispatch(fetchSnapshotInit({ 
                dataset: selectedDataset.id, 
                environmentTypeMode: "C2M25x" 
            }));
            dispatch(setStep(2));
        }
    };

    return (
        <div className="max-w-md mx-auto space-y-8 py-8">
            <div className="space-y-6">
                <div className="space-y-1.5">
                    <Label className="text-sm font-medium">Source Environment</Label>
                    <Select 
                        value={sourceEnvironment} 
                        onValueChange={(val) => dispatch(updateForm({ sourceEnvironment: val }))}
                        disabled={loading}
                    >
                        <SelectTrigger className="h-10">
                            {loading ? (
                                <div className="flex items-center gap-2">
                                    <Loader2 className="h-4 w-4 animate-spin" />
                                    <span>Loading...</span>
                                </div>
                            ) : (
                                <SelectValue placeholder="Select Environment" />
                            )}
                        </SelectTrigger>
                        <SelectContent>
                            {environments.length === 0 && !loading && (
                                <div className="p-2 text-sm text-muted-foreground">No environments found</div>
                            )}
                            {environments.map((env) => (
                                <SelectItem key={env.environmentName} value={env.environmentName}>
                                    {env.displayText}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>

                <div className="space-y-1.5">
                    <Label className="text-sm font-medium">Dataset</Label>
                    <Popover open={datasetOpen} onOpenChange={setDatasetOpen}>
                        <PopoverTrigger asChild>
                            <div className="relative">
                                <Input 
                                    className="h-10"
                                    placeholder="Search dataset..."
                                    value={selectedDataset ? selectedDataset.label : searchTerm}
                                    onChange={(e) => {
                                        const newValue = e.target.value;
                                        setSearchTerm(newValue);
                                        if (selectedDataset) {
                                            dispatch(updateForm({ selectedDataset: null }));
                                        }
                                        if (newValue.length > 0 && !datasetOpen) {
                                            setDatasetOpen(true);
                                        }
                                    }}
                                />
                                {searching ? (
                                    <Loader2 className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 animate-spin text-[#84B824]" />
                                ) : (
                                    <ChevronsUpDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 shrink-0 opacity-50" />
                                )}
                            </div>
                        </PopoverTrigger>
                        <PopoverContent 
                            className="w-[var(--radix-popover-trigger-width)] p-0" 
                            align="start"
                            onOpenAutoFocus={(e) => e.preventDefault()}
                        >
                            <Command shouldFilter={false}>
                                <CommandList>
                                    {searching ? (
                                        <div className="flex items-center justify-center p-4">
                                            <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
                                        </div>
                                    ) : (
                                        <>
                                            <CommandEmpty>No dataset found.</CommandEmpty>
                                            <CommandGroup>
                                                {searchResults.map((dataset) => (
                                                    <CommandItem
                                                        key={dataset.id}
                                                        value={dataset.id}
                                                        onSelect={() => {
                                                            dispatch(updateForm({ selectedDataset: dataset }));
                                                            setSearchTerm("");
                                                            setDatasetOpen(false);
                                                        }}
                                                        className="cursor-pointer"
                                                    >
                                                        <Check
                                                            className={cn(
                                                                "mr-2 h-4 w-4",
                                                                selectedDataset?.id === dataset.id ? "opacity-100" : "opacity-0"
                                                            )}
                                                        />
                                                        {highlightMatch(dataset.label, searchTerm)}
                                                    </CommandItem>
                                                ))}
                                            </CommandGroup>
                                        </>
                                    )}
                                </CommandList>
                            </Command>
                        </PopoverContent>
                    </Popover>
                </div>

                <div className="space-y-1.5">
                    <Label className="text-sm font-medium   ">Snapshot Profile</Label>
                    <Select 
                        value="" 
                        disabled
                    >
                        <SelectTrigger className="h-10">
                            <SelectValue placeholder="" />
                        </SelectTrigger>
                        <SelectContent>
                        </SelectContent>
                    </Select>
                </div>
            </div>

            <div className="flex items-center justify-between gap-4 pt-4">
                <Button
                className="h-10 px-10" 
                    variant="secondary"
                    onClick={() => window.history.back()}
                >
                    Cancel
                </Button>
                <Button
                 className="h-10 px-10"
                disabled={!selectedDataset || loading}
                    onClick={handleContinue}
                >
                    {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    Continue
                </Button>
            </div>
        </div>
    );
}
