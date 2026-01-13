"use client";

import { StreamWork } from "@/app/(dashboard)/workflow/release/types";
import { ReleaseCard } from "./release-card";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

interface StreamSectionProps {
    stream: StreamWork;
    selectedReleases: Set<string>;
    onReleaseSelect: (releaseId: string, selected: boolean) => void;
    onAddRelease?: (streamId: string) => void;
}

export function StreamSection({ stream, selectedReleases, onReleaseSelect, onAddRelease }: StreamSectionProps) {
    return (
        <div className="mb-8">
            {/* Stream Header */}
            <div className="flex items-center justify-between bg-foreground text-white px-6 py-3 rounded-md mb-6 shadow-sm">
                <h2 className="font-medium text-base tracking-wide">
                    {stream.displayText}
                </h2>
                <Button 
                    size="icon" 
                    variant="default"
                    className="h-8 w-8 rounded-sm transition-colors"
                    onClick={() => onAddRelease?.(stream.streamId)}
                >
                    <Plus className="h-5 w-5 stroke-[2.5]" />
                </Button>
            </div>

            {/* Releases Grid */}
            {stream.releases.length === 0 ? (
                 <div className="flex flex-col items-center justify-center p-12 border-2 border-dashed border-border/50 rounded-lg bg-secondary/5 text-muted-foreground">
                    <span className="text-sm">No releases in this stream</span>
                </div>
            ) : (
                <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,480px))] gap-6">
                    {stream.releases.map((release) => (
                        <ReleaseCard
                            key={release.releaseId}
                            release={release}
                            isSelected={selectedReleases.has(release.releaseId)}
                            onSelect={onReleaseSelect}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}
