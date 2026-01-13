import { useQuery } from '@tanstack/react-query';
import { useSelector } from 'react-redux';
import axiosInstance from '@/lib/axios';
import { LandingResponse, PackageDetailResponse } from '@/app/(dashboard)/workflow/package/types';
import { selectRequestContext } from '@/store/slices/globalSlice';

export const usePackages = () => {
    const requestContext = useSelector(selectRequestContext);

    return useQuery({
        queryKey: ['packages', requestContext?.environmentTypeMode],
        queryFn: async () => {
            const response = await axiosInstance.post('/landingMaint/read', {
                requestContext
            });
            return response as unknown as LandingResponse;
        }
    });
};

export const usePackageById = (packageId: string | undefined) => {
    const requestContext = useSelector(selectRequestContext);

    return useQuery({
        queryKey: ['package', packageId, requestContext?.environmentTypeMode],
        queryFn: async () => {
            if (!packageId) return null;
            
            if (packageId.toLowerCase() === 'new') {
                return ({
                    packages: [{
                        packageId: "NEW",
                        masterPackageId: "",
                        description: "",
                        status: "OPEN",
                        workflowStatus: "DRAFT",
                        creationDateFormatted: new Date().toLocaleDateString(),
                        isSelected: "N",
                        availableActions: [],
                        packageType: "CONFIG",
                        notes: [],
                        migrationRequests: [],
                        logs: [],
                        snapshots: [],
                        relatedReleases: [],
                    }]
                } as any) as PackageDetailResponse;
            }

            const response = await axiosInstance.post('/packageMaint/read', {
                mainRecordKey: packageId,
                requestContext
            });
            return response as unknown as PackageDetailResponse;
        },
        enabled: !!packageId
    });
};

export const usePackageTypes = () => {
    const requestContext = useSelector(selectRequestContext);

    return useQuery({
        queryKey: ['packageTypes', requestContext?.environmentTypeMode],
        queryFn: async () => {
            const response = await axiosInstance.post('/packageType/read', {
                requestContext,
                transactionType: "LIST"
            });
            return (response as any).packageTypes || [];
        }
    });
};
