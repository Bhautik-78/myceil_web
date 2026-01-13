"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { transformNameInput } from "@/lib/utils";
import { Label } from "@/components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { StreamWork } from "@/app/(dashboard)/workflow/release/types";
import { Merge } from "lucide-react";

interface ConsolidateReleaseFormProps {
    streams: StreamWork[];
    selectedReleaseCount: number;
    onConsolidate: (newReleaseName: string, targetStream: string) => void;
}

export function ConsolidateReleaseForm({
    streams,
    selectedReleaseCount,
    onConsolidate
}: ConsolidateReleaseFormProps) {
    const [newReleaseName, setNewReleaseName] = useState("");
    const [targetStream, setTargetStream] = useState("");

    const handleConsolidate = () => {
        if (newReleaseName && targetStream) {
            onConsolidate(newReleaseName, targetStream);
        }
    };

    if (selectedReleaseCount === 0) {
        return null;
    }

    return (
        <Card className="border-primary/20 bg-accent/5 shadow-none ring-0">
            <CardContent className="p-3">
                <div className="flex items-center gap-3">
                    <div className="flex-1">
                        <Input
                            id="release-name"
                            placeholder="New Release Name"
                            value={newReleaseName}
                            onChange={(e) => setNewReleaseName(transformNameInput(e.target.value))}
                            className="h-9 text-sm"
                        />
                    </div>
                    <div className="flex-1">
                        <Select value={targetStream} onValueChange={setTargetStream}>
                            <SelectTrigger id="target-stream" className="h-9 text-sm">
                                <SelectValue placeholder="Target Stream" />
                            </SelectTrigger>
                            <SelectContent>
                                {streams.map((stream) => (
                                    <SelectItem key={stream.streamId} value={stream.streamId}>
                                        {stream.displayText}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                    <Button
                        onClick={handleConsolidate}
                        disabled={!newReleaseName || !targetStream}
                        size="sm"
                        className="h-9 px-4 gap-2 font-medium"
                    >
                        <Merge className="h-4 w-4" />
                        Consolidate ({selectedReleaseCount})
                    </Button>
                </div>
            </CardContent>
        </Card>
    );
}
