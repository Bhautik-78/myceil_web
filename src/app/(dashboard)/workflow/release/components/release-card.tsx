"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Release } from "@/app/(dashboard)/workflow/release/types";
import { ReleaseStatusBadge } from "./status-badge";
import { Calendar, Package, AlertTriangle } from "lucide-react";
import { useNavigate } from "@tanstack/react-router";
import { cn } from "@/lib/utils";

interface ReleaseCardProps {
    release: Release;
    onSelect: (releaseId: string, selected: boolean) => void;
    isSelected: boolean;
}

export function ReleaseCard({ release, onSelect, isSelected }: ReleaseCardProps) {
    const navigate = useNavigate();

    const handleCheckboxChange = (checked: boolean) => {
        onSelect(release.releaseId, checked);
    };

    const handleTitleClick = (e: React.MouseEvent) => {
        e.stopPropagation();
        navigate({ to: `/workflow/release/${release.releaseId}` });
    };

    return (
        <Card 
            className="group transition-all relative bg-card border border-border/60 shadow-sm min-w-60"
        >
            <CardContent className="p-4 space-y-4">
                {/* Header: Title and Checkbox */}
                <div className="flex items-start justify-between gap-3">
                    <h3 
                        className="font-bold text-sm text-foreground uppercase tracking-tight leading-tight hover:text-primary transition-colors cursor-pointer"
                        onClick={handleTitleClick}
                    >
                        {release.masterReleaseId}
                    </h3>
                    <Checkbox
                        checked={isSelected}
                        onCheckedChange={handleCheckboxChange}
                        className="data-[state=checked]:bg-primary data-[state=checked]:border-primary h-5 w-5 border-2 border-muted-foreground/30"
                        onClick={(e) => e.stopPropagation()}
                    />
                </div>

                {/* Status Badge */}
                <div>
                   <ReleaseStatusBadge status={release.status} />
                </div>

                {/* Metadata List */}
                <div className="space-y-2.5 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2.5">
                        <Package className="h-4 w-4 stroke-[1.5]" />
                        <span>{release.totalPackageCount} packages</span>
                    </div>
                    
                    <div className="flex items-center gap-2.5">
                        <AlertTriangle className="h-4 w-4 stroke-[1.5]" />
                        <span>{release.errPackageCount} issues</span>
                    </div>

                    <div className="flex items-center gap-2.5">
                        <Calendar className="h-4 w-4 stroke-[1.5]" />
                        <span className="truncate">{release.creationDateFormatted}</span>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
