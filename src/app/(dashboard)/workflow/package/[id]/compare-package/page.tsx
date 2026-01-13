import { useParams } from '@tanstack/react-router'
import { usePackageById } from "@/hooks/usePackages";
import { DashboardHeader } from "@/components/common/layout/header";
import { CustomBreadcrumb } from "@/components/common/custom-breadcrumb";
import { ComparePackageForm } from "./components/compare-package-form";
import { Loader2 } from "lucide-react";

export function ComparePackagePage() {
    const { id: packageId } = useParams({ from: '/_dashboard/workflow/package/$id/compare-package' });
    const { data: packageData, isLoading: packageLoading } = usePackageById(packageId);
    const selectedPackage = packageData?.packages?.[0];

    if (packageLoading && !selectedPackage) {
        return (
            <div className="flex flex-col h-full bg-background transition-all duration-300">
                <DashboardHeader title="Compare Package" icon="GitCompare">
                    <div className="flex w-full items-center justify-between gap-4">
                        <div className="flex flex-col gap-0.5">
                            <CustomBreadcrumb 
                                items={[
                                    { label: "Workflow", href: "#" },
                                    { label: "My Open Packages", href: "/workflow/package" },
                                    { label: "Loading...", href: "#" },
                                    { label: "Compare Package" }
                                ]} 
                            />
                        </div>
                    </div>
                </DashboardHeader>
                <div className="flex-1 flex items-center justify-center">
                    <Loader2 className="h-8 w-8 animate-spin text-primary" />
                </div>
            </div>
        );
    }

    const packageName = selectedPackage?.masterPackageId || packageId;

    return (
        <div className="flex flex-col h-full bg-background transition-all duration-300">
            <DashboardHeader title="Compare Package" icon="GitCompare">
                <div className="flex w-full items-center justify-between gap-4">
                    <div className="flex flex-col gap-0.5">
                        <CustomBreadcrumb 
                            items={[
                                { label: "Workflow", href: "#" },
                                { label: "My Open Packages", href: "/workflow/package" },
                                { label: packageName, href: `/workflow/package/${packageId}` },
                                { label: "Compare Package" }
                            ]} 
                        />
                    </div>
                </div>
            </DashboardHeader>

            <div className="flex-1 overflow-y-auto p-6">
                <div className="max-w-4xl mx-auto">
                    <ComparePackageForm packageId={packageId} selectedPackage={selectedPackage as any} />
                </div>
            </div>
        </div>
    );
}

export default ComparePackagePage;
