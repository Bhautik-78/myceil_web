'use client'

import { useReleases } from "@/hooks/useReleases";
import { useReleaseMutation } from "@/hooks/useReleaseMutations";
import { ReleaseList } from "@/app/(dashboard)/workflow/release/components/release-list";

export default function ReleaseIndexPage() {
    const { data, isLoading, error } = useReleases();
    const mutation = useReleaseMutation();

    const handleConsolidate = async (
        newReleaseName: string,
        targetStream: string,
        selectedReleaseIds: string[]
    ) => {
        if (!data) return;

        const payload = {
            ...data,
            newReleaseName,
            targetStream,
            streamListWork: data.streamListWork?.map(stream => ({
                ...stream,
                releases: stream.releases.map(release => ({
                    ...release,
                    isSelected: selectedReleaseIds.includes(release.releaseId)
                }))
            })),
            transactionType: "CONSOLIDATE_RELEASE"
        };

        await mutation.mutateAsync({ 
            endpoint: '/releaseMaint/write', 
            payload,
            successMessage: "Releases consolidated successfully"
        });
    };

    return (
        <ReleaseList
            data={data || null}
            loading={isLoading}
            error={error ? (error as any).message : null}
            onConsolidate={handleConsolidate}
        />
    );
}