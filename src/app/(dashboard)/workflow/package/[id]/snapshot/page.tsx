import { fetchSnapshotInit } from "@/store/slices/snapshotSlice";
import { DashboardHeader } from "@/components/common/layout/header";
import { CustomBreadcrumb } from "@/components/common/custom-breadcrumb";
import { Step1ExtractionSource } from "./components/step-1-extraction-source";
import { Step2ExtractionParameters } from "./components/step-2-extraction-parameters";
import { Step3ProcessingOptions } from "./components/step-3-processing-options";
import { cn } from "@/lib/utils";
import { ChevronRight } from "lucide-react";
import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { useParams } from "@tanstack/react-router";
import { usePackageById } from "@/hooks/usePackages";

export default function TakeSnapshotPage() {
    const { id: packageId } = useParams({ from: '/_dashboard/workflow/package/$id/snapshot' });
    const dispatch = useAppDispatch();
    const { currentStep } = useAppSelector((state) => state.snapshot);
    const { data: packageData, isLoading: packageLoading } = usePackageById(packageId);
    const selectedPackage = packageData?.packages?.[0];

    const { environments, loading: snapshotLoading } = useAppSelector((state) => state.snapshot);
    useEffect(() => {
        if (environments.length === 0 && !snapshotLoading) {
            dispatch(fetchSnapshotInit({ dataset: "XXXXXXXXXXXX", environmentTypeMode: "C2M25x" }));
        }
    }, [dispatch, environments.length, snapshotLoading]);

    const packageName = selectedPackage?.masterPackageId || packageId;

    const steps = [
        { id: 1, title: "Choose Extraction Source" },
        { id: 2, title: "Provide Extraction Parameters" },
        { id: 3, title: "Specify Processing Options" }
    ];

    return (
        <div className="flex flex-col h-full bg-background transition-all duration-300">
            <DashboardHeader title="Take Snapshot" icon="Camera">
                <div className="flex w-full items-center justify-between gap-4">
                    <div className="flex flex-col gap-0.5">
                        <CustomBreadcrumb 
                            items={[
                                { label: "Workflow", href: "#" },
                                { label: "My Packages", href: "/workflow/package" },
                                { label: packageName, href: `/workflow/package/${packageId}` },
                                { label: "Take Snapshot" }
                            ]} 
                        />
                    </div>
                </div>
            </DashboardHeader>

            <div className="flex-1 overflow-y-auto p-6">
                <div className="max-w-sm mx-auto space-y-8">
                    {/* Progress Indicator */}
                    <div className="flex flex-col mx-auto gap-4 p-2 mb-2 max-w-lg items-center">
                        <div className="flex items-center gap-1.5 w-full">
                            {steps.map((step) => (
                                <div key={step.id} className="flex-1">
                                    <div className={cn(
                                        "h-2 rounded-full transition-all duration-300",
                                        step.id <= currentStep ? "bg-primary" : "bg-secondary"
                                    )} />
                                </div>
                            ))}
                        </div>
                        
                        <div className="flex items-center gap-2 text-base font-medium">
                            <span className="">Step {currentStep} of 3</span>
                            <ChevronRight className="h-5 w-5" />
                            <span className="">{steps[currentStep - 1].title}</span>
                        </div>
                    </div>

                    {/* Step Content */}
                    <div className="bg-background rounded-xl">
                        {currentStep === 1 && <Step1ExtractionSource />}
                        {currentStep === 2 && <Step2ExtractionParameters />}
                        {currentStep === 3 && <Step3ProcessingOptions packageId={packageId} />}
                    </div>
                </div>
            </div>
        </div>
    );
}
