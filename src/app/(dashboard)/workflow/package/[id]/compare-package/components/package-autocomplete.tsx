"use client";

import { useState, useEffect, useCallback } from "react";
import { Check, ChevronsUpDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
    Command,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
} from "@/components/ui/command";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover";
import { toast } from "sonner";

interface SearchResult {
    id: string;
    label: string;
    value: string;
}

interface PackageAutocompleteProps {
    onSelect: (pkg: { id: string, label: string } | null) => void;
}

export function PackageAutocomplete({ onSelect }: PackageAutocompleteProps) {
    const [open, setOpen] = useState(false);
    const [inputValue, setInputValue] = useState("");
    const [results, setResults] = useState<SearchResult[]>([]);
    const [searching, setSearching] = useState(false);
    const [selectedPkg, setSelectedPkg] = useState<{id: string, label: string} | null>(null);

    const searchPackages = useCallback(async (term: string) => {
        if (term.length < 2) {
            setResults([]);
            return;
        }
        setSearching(true);
        try {
            const response = await fetch('https://demo1001.myceli.com/mmmWeb/app/packageMaint/autoComplete', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    requestContext: {
                        isBatch: false,
                        isDebugMode: false,
                        contextUser: "rchavan@myceli.com",
                        environmentTypeMode: "C2M25x"
                    },
                    autoCompleteSource: "PACKAGE",
                    term
                })
            });
            const data = await response.json();
            if (data.results) {
                setResults(data.results);
            }
        } catch (error) {
            console.error("Failed to search packages", error);
        } finally {
            setSearching(false);
        }
    }, []);

    useEffect(() => {
        const timer = setTimeout(() => {
            if (inputValue) searchPackages(inputValue);
        }, 300);
        return () => clearTimeout(timer);
    }, [inputValue, searchPackages]);

    return (
        <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
                <Button
                    variant="outline"
                    role="combobox"
                    aria-expanded={open}
                    className="w-full justify-between h-11 border-[#E4E4E7] rounded-lg px-3"
                >
                    <span className={cn(selectedPkg ? "text-[#101828]" : "text-[#A1A1AA]")}>
                        {selectedPkg ? selectedPkg.label : "Configuration"}
                    </span>
                    <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50 text-[#71717A]" />
                </Button>
            </PopoverTrigger>
            <PopoverContent className="w-[var(--radix-popover-trigger-width)] p-0" align="start">
                <Command shouldFilter={false}>
                    <CommandInput 
                        placeholder="Type package name..." 
                        value={inputValue}
                        onValueChange={setInputValue}
                    />
                    <CommandList>
                        {searching && <div className="p-4 text-center text-sm text-[#71717A]">Searching...</div>}
                        {!searching && results.length === 0 && inputValue.length >= 2 && (
                            <CommandEmpty>No package found.</CommandEmpty>
                        )}
                        <CommandGroup>
                            {results.map((pkg) => (
                                <CommandItem
                                    key={pkg.id}
                                    value={pkg.value}
                                    onSelect={() => {
                                        const selection = { id: pkg.id, label: pkg.label };
                                        setSelectedPkg(selection);
                                        onSelect(selection);
                                        setOpen(false);
                                    }}
                                >
                                    <Check
                                        className={cn(
                                            "mr-2 h-4 w-4",
                                            selectedPkg?.id === pkg.id ? "opacity-100" : "opacity-0"
                                        )}
                                    />
                                    {pkg.label}
                                </CommandItem>
                            ))}
                        </CommandGroup>
                    </CommandList>
                </Command>
            </PopoverContent>
        </Popover>
    );
}
