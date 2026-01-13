import { useQuery, useMutation } from '@tanstack/react-query';
import { useSelector } from 'react-redux';
import axiosInstance from '@/lib/axios';
import { ReleaseMaintenanceBean } from '@/app/(dashboard)/workflow/release/types';
import { selectRequestContext } from '@/store/slices/globalSlice';

export const useReleases = (pipelineId: string = "C2M-MAIN", maxDisplay: number = 10) => {
    const requestContext = useSelector(selectRequestContext);

    return useQuery({
        queryKey: ['releases', requestContext, pipelineId, maxDisplay],
        queryFn: async () => {
            const response = await axiosInstance.post('/releaseMaint/read', {
                requestContext,
                pipelineIdFilter: pipelineId,
                pipelineMaxReleaseDisplayFilter: maxDisplay
            });
            return response as unknown as ReleaseMaintenanceBean;
        }
    });
};

export const useReleaseById = (releaseId: string | undefined) => {
    const requestContext = useSelector(selectRequestContext);

    return useQuery({
        queryKey: ['release', releaseId, requestContext],
        queryFn: async () => {
            if (!releaseId) return null;
            
            if (releaseId.toLowerCase() === 'new') {
                return ({
                    mainRecordKey: "NEW",
                    requestContext,
                    releases: [{
                        releaseId: "",
                        masterReleaseId: "",
                        status: "PENDING",
                        description: "",
                        streamId: "",
                        rowAction: "C",
                        packages: [],
                        logGroups: [],
                        builds: [],
                        warnings: [],
                        schedule: [],
                        compareLogs: [],
                        reconciliations: [],
                        restoreReleases: []
                    }]
                } as any) as ReleaseMaintenanceBean;
            }

            const response = await axiosInstance.post('/releaseMaint/read', {
                mainRecordKey: releaseId,
                requestContext
            });
            
            const data = response as unknown as ReleaseMaintenanceBean;
            
            // If and when data is returned, ensure the releases array is at least initialized if NEW
            if (data.mainRecordKey === "NEW" && (!data.releases || data.releases.length === 0)) {
                data.releases = [{
                    releaseId: "",
                    masterReleaseId: "",
                    status: "PENDING",
                    description: "",
                    streamId: data.streamListWork?.[0]?.streamId || "",
                    rowAction: "C",
                    packages: [],
                    logGroups: [],
                    builds: [],
                    warnings: [],
                    schedule: [],
                    compareLog: [],
                    reconciliations: [],
                    restoreReleases: []
                } as any];
            }
            
            return data;
        },
        enabled: !!releaseId
    });
};

export const useReleaseAutoComplete = (term: string, releaseId: string | undefined) => {
    const requestContext = useSelector(selectRequestContext);

    return useQuery({
        queryKey: ['release-autocomplete', term, releaseId, requestContext],
        queryFn: async () => {
            if (!term || !releaseId) return [];
            
            const response = await axiosInstance.post('/releaseMaint/autoComplete', {
                requestContext,
                autoCompleteSource: "AVAIL*PACKAGES",
                term: `${term}|${releaseId}`
            });
            return (response as any).results || [];
        },
        enabled: !!term && !!releaseId
    });
};

export const useReleaseSearch = () => {
    const requestContext = useSelector(selectRequestContext);

    return useMutation({
        mutationFn: async (packageSearchJson: string) => {
            const response = await axiosInstance.post('/releaseMaint/search', {
                packageSearchJson,
                requestContext
            });
            return response as unknown as ReleaseMaintenanceBean;
        }
    });
};
