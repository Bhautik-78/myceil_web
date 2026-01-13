"use client";

import * as React from "react";
import { Search, Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useReleaseAutoComplete } from "@/hooks/useReleases";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";

interface PackageAutocompleteProps {
    onSelect: (pkg: { id: string; label: string; value: string }) => void;
    releaseId: string;
    disabled?: boolean;
}

export function PackageAutocomplete({ onSelect, releaseId, disabled }: PackageAutocompleteProps) {
    const [open, setOpen] = React.useState(false);
    const [searchTerm, setSearchTerm] = React.useState("");
    const [debouncedTerm, setDebouncedTerm] = React.useState("");

    React.useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedTerm(searchTerm);
        }, 300);
        return () => clearTimeout(timer);
    }, [searchTerm]);

    const { data: results = [], isLoading: loading } = useReleaseAutoComplete(
        debouncedTerm.length >= 2 ? debouncedTerm : "", 
        releaseId
    );

    return (
        <div className="flex items-center gap-2">
            <Popover open={open} onOpenChange={setOpen}>
                <PopoverTrigger asChild>
                    <div className="relative w-full max-w-sm">
                        <Input
                            placeholder="i.e., CM.MYC.0801.V01"
                            value={searchTerm}
                            onChange={(e) => {
                                setSearchTerm(e.target.value);
                                if (!open) setOpen(true);
                            }}
                            disabled={disabled}
                            className="h-10 pr-10 border-border bg-card"
                        />
                        <div className="absolute right-0 top-0 h-full px-3 flex items-center border-l bg-muted/30 hover:bg-muted/50 cursor-pointer rounded-r-md transition-colors border-border">
                            {loading ? (
                                <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
                            ) : (
                                <Search className="h-4 w-4 text-muted-foreground" />
                            )}
                        </div>
                    </div>
                </PopoverTrigger>
                <PopoverContent className="w-[400px] p-0" align="start">
                    <Command shouldFilter={false}>
                        <CommandList>
                            {loading && results.length === 0 && (
                                <div className="py-6 text-center text-sm text-muted-foreground flex items-center justify-center gap-2">
                                    <Loader2 className="h-4 w-4 animate-spin" />
                                    Searching...
                                </div>
                            )}
                            {!loading && searchTerm.length >= 2 && results.length === 0 && (
                                <CommandEmpty>No packages found.</CommandEmpty>
                            )}
                            {searchTerm.length < 2 && (
                                <div className="py-6 text-center text-sm text-muted-foreground">
                                    Type at least 2 characters to search...
                                </div>
                            )}
                            <CommandGroup>
                                {results.map((result: any) => (
                                    <CommandItem
                                        key={result.id}
                                        value={result.id}
                                        onSelect={() => {
                                            onSelect(result);
                                            setOpen(false);
                                            setSearchTerm("");
                                        }}
                                        className="cursor-pointer py-3 px-4 flex flex-col items-start gap-1"
                                    >
                                        <span className="font-semibold text-foreground">{result.label}</span>
                                        <span className="text-[10px] text-muted-foreground font-mono">ID: {result.id}</span>
                                    </CommandItem>
                                ))}
                            </CommandGroup>
                        </CommandList>
                    </Command>
                </PopoverContent>
            </Popover>
        </div>
    );
}
