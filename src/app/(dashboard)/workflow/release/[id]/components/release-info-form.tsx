"use client";

import { Input } from "@/components/ui/input";
import { transformNameInput } from "@/lib/utils";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

interface ReleaseInfoFormProps {
    releaseId: string;
    description: string;
    masterReleaseId: string;
    streamId: string;
    environments?: { streamId: string, infoString: string }[];
    onUpdate?: (updates: { description?: string, masterReleaseId?: string, streamId?: string }) => void;
    isNew?: boolean;
}

export function ReleaseInfoForm({ 
    releaseId, 
    description, 
    masterReleaseId, 
    streamId,
    environments = [],
    onUpdate,
    isNew = false
}: ReleaseInfoFormProps) {
    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-1.5">
                    <Label htmlFor="release-name" className="text-xs font-semibold text-foreground/70 uppercase tracking-wider">Release Name</Label>
                    <Input 
                        id="release-name" 
                        value={masterReleaseId} 
                        onChange={(e) => {
                            const val = transformNameInput(e.target.value);
                            onUpdate?.({ masterReleaseId: val });
                        }}
                        disabled={!isNew}
                        className="h-11 border-border font-medium disabled:opacity-80 disabled:cursor-not-allowed" 
                        placeholder="ALPHANUMERIC_ONLY"
                    />
                </div>
                
                <div className="space-y-1.5">
                    <Label htmlFor="pipeline" className="text-xs font-semibold text-foreground/70 uppercase tracking-wider">Pipeline Environment</Label>
                    <Select 
                        value={streamId} 
                        onValueChange={(val) => onUpdate?.({ streamId: val })}
                    >
                        <SelectTrigger id="pipeline" className="h-11 font-medium border-border">
                            <SelectValue placeholder="Select pipeline" />
                        </SelectTrigger>
                        <SelectContent>
                            {environments.map((env: any) => (
                                <SelectItem key={env.streamId} value={env.streamId}>
                                    {env.infoString}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>
                
                <div className="space-y-1.5">
                    <Label htmlFor="release-id" className="text-xs font-semibold text-foreground/70 uppercase tracking-wider">Release Id</Label>
                    <Input 
                        id="release-id" 
                        value={releaseId || "NEW"} 
                        disabled 
                        className="h-11 bg-muted/50 border-border font-medium disabled:opacity-80 disabled:cursor-not-allowed" 
                    />
                </div>
            </div>
            
            <div className="space-y-1.5">
                <Label htmlFor="description" className="text-xs font-semibold text-foreground/70 uppercase tracking-wider">Description</Label>
                <Textarea 
                    id="description" 
                    value={description}
                    onChange={(e) => onUpdate?.({ description: e.target.value })}
                    className="min-h-[120px] resize-none py-3 px-4 text-sm leading-relaxed border-border"
                    placeholder="Enter release description..."
                />
            </div>
        </div>
    );
}
