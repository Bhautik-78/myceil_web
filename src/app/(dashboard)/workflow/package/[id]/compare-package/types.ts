export interface CompareState {
    environments: Environment[];
    loading: boolean;
    error: string | null;
    comparing: boolean;
    
    compareBasis: 'E' | 'P';
    selectedEnvironment: string;
    selectedPackageId: string;
    selectedPackageLabel: string;
    scheduleDate: string;
    numberOfThreads: number;
    
    searchingPackages: boolean;
    packageSearchResults: PackageSearchResult[];
}

export interface Environment {
    environmentName: string;
    displayText: string;
    environmentType: string;
}

export interface EnvironmentResponse {
    type: string;
    environments: Environment[];
}

export interface PackageSearchResult {
    id: string;
    label: string;
    value: string;
}

export interface AutoCompleteResponse {
    results: PackageSearchResult[];
}

export interface ComparePayload {
    mainRecordKey: string;
    packages: any[]; // The full package object from Redux
    transactionType: "COMPARE";
    processingOption: "B"; // Always "B" based on screenshots/API docs
    scheduleDateTime: string;
    numberOfThreads: number;
    comparisonEnvironment?: string;
    comparisonPackageId?: string;
    suppressMatches: "N";
    retainMatches: "Y" | "N";
    requestContext: {
        isBatch: boolean;
        isDebugMode: boolean;
        contextUser: string;
        environmentTypeMode: string;
    };
}
