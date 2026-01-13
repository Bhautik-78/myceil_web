"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";

interface SearchParams {
    requestor: string;
    packageName: string;
    description: string;
    status: string;
    config: string;
    creation: string;
    releaseName: string;
    releaseId: string;
    pipelineBranch: string;
}

interface ReleaseSearchFormProps {
    onSearch: (payload: string) => void;
    isLoading: boolean;
}

const DEFAULT_PARAMS: SearchParams = {
    requestor: "",
    packageName: "",
    description: "",
    status: "ALL",
    config: "ALL",
    creation: "D5", // All
    releaseName: "",
    releaseId: "",
    pipelineBranch: "",
};

export function ReleaseSearchForm({ onSearch, isLoading }: ReleaseSearchFormProps) {
    const [params, setParams] = useState<SearchParams>(DEFAULT_PARAMS);

    const handleSearch = () => {
        // Build the complex packageSearchJson string expected by the backend
        const searchJsonObj: any = {};
        
        if (params.requestor) searchJsonObj.requestor = { label: "Requestor", visible: "Y", searchValue: params.requestor };
        else searchJsonObj.requestor = { label: "Requestor", visible: "N" };

        if (params.packageName) searchJsonObj.packageName = { label: "Package Name", visible: "Y", searchValue: params.packageName };
        else searchJsonObj.packageName = { label: "Package Name", visible: "N" };

        if (params.description) searchJsonObj.description = { label: "Description", visible: "Y", searchValue: params.description };
        else searchJsonObj.description = { label: "Description", visible: "N" };

        if (params.status !== "ALL") {
            searchJsonObj.status = { 
                label: "Status", 
                visible: "Y", 
                searchValue: params.status,
                domainValues: [
                    { dn: "Archived", dv: "ARCHIVED" },
                    { dn: "Built", dv: "BUILT" },
                    { dn: "Deployed", dv: "DEPLOYED" },
                    { dn: "Error", dv: "ERROR" },
                    { dn: "Sealed", dv: "SEALED" },
                    { dn: "Pending", dv: "PENDING" }
                ]
            };
        } else {
            searchJsonObj.status = { label: "Status", visible: "N" };
        }

        if (params.config !== "ALL") {
            searchJsonObj.config = { 
                label: "Config Packages?", 
                visible: "Y", 
                searchValue: params.config,
                domainValues: [
                    { dn: "No", dv: "N" },
                    { dn: "Yes", dv: "Y" }
                ]
            };
        } else {
            searchJsonObj.config = { label: "Config Packages?", visible: "N" };
        }

        searchJsonObj.creation = { 
            label: "Creation Date", 
            visible: params.creation === "D5" ? "N" : "Y", 
            searchValue: params.creation,
            domainValues: [
                { dn: "Today", dv: "D1" },
                { dn: "This Week", dv: "D2" },
                { dn: "This Month", dv: "D3" },
                { dn: "This Year", dv: "D4" },
                { dn: "All", dv: "D5" }
            ]
        };

        if (params.releaseName) searchJsonObj.releaseName = { label: "Release Name", visible: "Y", searchValue: params.releaseName };
        else searchJsonObj.releaseName = { label: "Release Name", visible: "N" };

        if (params.releaseId) searchJsonObj.releaseId = { label: "Release Id", visible: "Y", searchValue: params.releaseId };
        else searchJsonObj.releaseId = { label: "Release Id", visible: "N" };

        if (params.pipelineBranch) searchJsonObj.pipelineBranch = { label: "Pipeline Environment", visible: "Y", searchValue: params.pipelineBranch };
        else searchJsonObj.pipelineBranch = { label: "Pipeline Environment", visible: "N" };

        onSearch(JSON.stringify(searchJsonObj));
    };

    const reset = () => {
        setParams(DEFAULT_PARAMS);
    };

    return (
        <div className="flex flex-col gap-6">
            <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-foreground">Filters</h2>
                <Button 
                    variant="ghost" 
                    size="sm" 
                    className="text-primary hover:text-primary/80 h-auto p-0 font-medium"
                    onClick={reset}
                >
                    Reset all
                </Button>
            </div>

            <div className="space-y-4">
                <div className="space-y-2">
                    <Label className="text-sm font-semibold text-foreground">Requestor</Label>
                    <Input 
                        placeholder="Enter requestor name" 
                        value={params.requestor}
                        onChange={e => setParams(prev => ({ ...prev, requestor: e.target.value }))}
                        className="bg-background h-10"
                    />
                </div>

                <div className="space-y-2">
                    <Label className="text-sm font-semibold text-foreground">Package Name</Label>
                    <Input 
                        placeholder="Enter package name" 
                        value={params.packageName}
                        onChange={e => setParams(prev => ({ ...prev, packageName: e.target.value }))}
                        className="bg-background h-10"
                    />
                </div>

                <div className="space-y-2">
                    <Label className="text-sm font-semibold text-foreground">Description</Label>
                    <Input 
                        placeholder="Add short description" 
                        value={params.description}
                        onChange={e => setParams(prev => ({ ...prev, description: e.target.value }))}
                        className="bg-background h-10"
                    />
                </div>

                <div className="space-y-2">
                    <Label className="text-sm font-semibold text-foreground">Status</Label>
                    <Select value={params.status} onValueChange={v => setParams(prev => ({ ...prev, status: v }))}>
                        <SelectTrigger className="bg-background h-10">
                            <SelectValue placeholder="Select status" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="ALL">All Statuses</SelectItem>
                            <SelectItem value="PENDING">Pending</SelectItem>
                            <SelectItem value="BUILT">Built</SelectItem>
                            <SelectItem value="DEPLOYED">Deployed</SelectItem>
                            <SelectItem value="SEALED">Sealed</SelectItem>
                            <SelectItem value="ERROR">Error</SelectItem>
                            <SelectItem value="ARCHIVED">Archived</SelectItem>
                        </SelectContent>
                    </Select>
                </div>

                <div className="space-y-2">
                    <Label className="text-sm font-semibold text-foreground">Config Packages</Label>
                    <Select value={params.config} onValueChange={v => setParams(prev => ({ ...prev, config: v }))}>
                        <SelectTrigger className="bg-background h-10">
                            <SelectValue placeholder="Select Yes/No" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="ALL">All</SelectItem>
                            <SelectItem value="Y">Yes</SelectItem>
                            <SelectItem value="N">No</SelectItem>
                        </SelectContent>
                    </Select>
                </div>

                <div className="space-y-2">
                    <Label className="text-sm font-semibold text-foreground">Creation Date</Label>
                    <Select value={params.creation} onValueChange={v => setParams(prev => ({ ...prev, creation: v }))}>
                        <SelectTrigger className="bg-background h-10">
                            <SelectValue placeholder="Select date" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="D5">All Time</SelectItem>
                            <SelectItem value="D1">Today</SelectItem>
                            <SelectItem value="D2">This Week</SelectItem>
                            <SelectItem value="D3">This Month</SelectItem>
                            <SelectItem value="D4">This Year</SelectItem>
                        </SelectContent>
                    </Select>
                </div>

                <div className="space-y-2">
                    <Label className="text-sm font-semibold text-foreground">Release Name</Label>
                    <Input 
                        placeholder="Enter release name" 
                        value={params.releaseName}
                        onChange={e => setParams(prev => ({ ...prev, releaseName: e.target.value }))}
                        className="bg-background h-10"
                    />
                </div>

                <div className="space-y-2">
                    <Label className="text-sm font-semibold text-foreground">Release Id</Label>
                    <Input 
                        placeholder="Enter release ID" 
                        value={params.releaseId}
                        onChange={e => setParams(prev => ({ ...prev, releaseId: e.target.value }))}
                        className="bg-background h-10"
                    />
                </div>

                <div className="space-y-2">
                    <Label className="text-sm font-semibold text-foreground">Pipeline Environment</Label>
                    <Input 
                        placeholder="Enter environment" 
                        value={params.pipelineBranch}
                        onChange={e => setParams(prev => ({ ...prev, pipelineBranch: e.target.value }))}
                        className="bg-background h-10"
                    />
                </div>
            </div>

            <Button 
                className="w-full h-10 font-bold tracking-tight mt-2" 
                onClick={handleSearch}
                disabled={isLoading}
            >
                {isLoading ? "Searching..." : "FIND RELEASES"}
            </Button>
        </div>
    );
}
