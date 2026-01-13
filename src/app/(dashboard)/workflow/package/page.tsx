"use client";

import * as React from "react";
import { usePackages } from "@/hooks/usePackages";
import { PackageList } from "@/app/(dashboard)/workflow/package/components";
import { useAppDispatch } from "@/store/hooks";
import { setTargetDefinitions } from "@/store/slices/globalSlice";

export default function PackageIndexPage() {
    const { data: landingData, isLoading, error } = usePackages();
    const dispatch = useAppDispatch();

    React.useEffect(() => {
        if (landingData?.targetDefinitionInfoListWork) {
            dispatch(setTargetDefinitions(landingData.targetDefinitionInfoListWork));
        }
    }, [landingData, dispatch]);

    return (
        <PackageList
            landingData={landingData || null}
            loading={isLoading}
            error={error ? error.message : null}
        />
    );
}
