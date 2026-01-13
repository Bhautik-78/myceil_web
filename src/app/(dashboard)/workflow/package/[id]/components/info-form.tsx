"use client";

import { Input } from "@/components/ui/input";
import { transformNameInput } from "@/lib/utils";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useState, useEffect } from "react";

interface PackageInfoFormProps {
    packageId: string;
    packageName: string;
    packageType?: string;
    description: string;
    isNew?: boolean;
    onUpdate?: (updates: { description?: string, packageType?: string, masterPackageId?: string }) => void;
}

export function PackageInfoForm({ packageId, packageName, packageType, description, isNew, onUpdate }: PackageInfoFormProps) {
    const [localDescription, setLocalDescription] = useState(description);
    const [localType, setLocalType] = useState(packageType || "CONFIG");

    // Update local state when props change
    useEffect(() => {
        setLocalDescription(description);
        setLocalType(packageType || "CONFIG");
    }, [description, packageType]);

    const handleDescriptionChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        setLocalDescription(e.target.value);
        if (onUpdate) {
            onUpdate({ description: e.target.value });
        }
    };

    const handleTypeChange = (value: string) => {
        setLocalType(value);
        if (onUpdate) {
            onUpdate({ packageType: value });
        }
    };

    const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const val = transformNameInput(e.target.value);
        if (onUpdate) {
            onUpdate({ masterPackageId: val });
        }
    };

    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-1.5">
                    <Label htmlFor="package-name" className="text-xs font-semibold text-foreground/70 uppercase tracking-wider">Package Name</Label>
                    <Input 
                        id="package-name" 
                        value={packageName} 
                        onChange={handleNameChange}
                        disabled={!isNew}
                        className="h-11 bg-muted font-medium disabled:opacity-80 disabled:cursor-not-allowed" 
                        style={isNew ? { backgroundColor: 'transparent' } : {}}
                    />
                </div>
                
                <div className="space-y-1.5">
                    <Label htmlFor="package-type" className="text-xs font-semibold text-foreground/70 uppercase tracking-wider">Package Type</Label>
                    <Select value={localType} onValueChange={handleTypeChange}>
                        <SelectTrigger id="package-type" className="h-11 font-medium">
                            <SelectValue placeholder="Select type" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="CONFIG">Configuration</SelectItem>
                            <SelectItem value="XACTION">Transactional</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                
                <div className="space-y-1.5">
                    <Label htmlFor="package-id" className="text-xs font-semibold text-foreground/70 uppercase tracking-wider">Package Id</Label>
                    <Input 
                        id="package-id" 
                        value={packageId} 
                        disabled 
                        className="h-11 bg-muted font-medium disabled:opacity-80 disabled:cursor-not-allowed" 
                    />
                </div>
            </div>
            
            <div className="space-y-1.5">
                <Label htmlFor="description" className="text-xs font-semibold text-foreground/70 uppercase tracking-wider">Description</Label>
                <Textarea 
                    id="description" 
                    value={localDescription}
                    onChange={handleDescriptionChange}
                    className="min-h-[140px] resize-none py-3 px-4 text-sm leading-relaxed"
                    placeholder="Enter package description..."
                />
            </div>
        </div>
    );
}
