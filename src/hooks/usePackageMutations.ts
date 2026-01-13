import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useSelector } from 'react-redux';
import axiosInstance from '@/lib/axios';
import { selectRequestContext } from '@/store/slices/globalSlice';
import { toast } from 'sonner';

export const usePackageMutation = () => {
    const queryClient = useQueryClient();
    const requestContext = useSelector(selectRequestContext);

    const performMutation = async ({ 
        endpoint, 
        payload, 
        successMessage 
    }: { 
        endpoint: string; 
        payload: any; 
        successMessage?: string 
    }) => {
        const response = await axiosInstance.post(endpoint, {
            ...payload,
            requestContext
        });
        
        if ((response as any).requestContext?.serverMessage) {
            throw new Error((response as any).requestContext.serverMessage);
        }

        if (successMessage) {
            toast.success(successMessage);
        }
        
        return response;
    };

    return useMutation({
        mutationFn: performMutation,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['packages'] });
            queryClient.invalidateQueries({ queryKey: ['package'] });
        },
        onError: (error: any) => {
            toast.error(error.message || 'Action failed');
        }
    });
};

