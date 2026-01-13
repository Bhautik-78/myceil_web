"use client";

import { useNavigate, useParams } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { PackageDetailView } from "./components/detail-view";
import { Loader2 } from "lucide-react";
import { DashboardHeader } from "@/components/common/layout/header";
import { CustomBreadcrumb } from "@/components/common/custom-breadcrumb";
import { RawPackage } from "../types";
import { usePackageById, usePackageTypes } from "@/hooks/usePackages";
import { usePackageMutation } from "@/hooks/usePackageMutations";

export function PackageDetailPage() {
    const { id } = useParams({ from: '/_dashboard/workflow/package/$id/' });
    const navigate = useNavigate();
    
    // Check if creating a new package
    const isNew = id?.toLowerCase() === 'new';

    const { data: detailData, isLoading, error } = usePackageById(id);
    const { data: packageTypes } = usePackageTypes();
    const mutation = usePackageMutation();

    const [draftPackage, setDraftPackage] = useState<RawPackage | null>(null);

    useEffect(() => {
        if (detailData?.packages?.[0]) {
            setDraftPackage(detailData.packages[0]);
        }
    }, [detailData]);

    const selectedPackage = draftPackage || detailData?.packages?.[0] || null;

    if (isLoading && !selectedPackage) {
        return (
            <div className="flex flex-col h-full">
                <DashboardHeader title="Loading..." icon="GitBranch" />
                <div className="flex flex-1 items-center justify-center">
                    <Loader2 className="h-8 w-8 animate-spin text-primary" />
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex flex-col h-full">
                <DashboardHeader title="Error" icon="GitBranch" />
                <div className="flex flex-1 items-center justify-center text-destructive">
                    {(error as any).message}
                </div>
            </div>
        );
    }

    if (!selectedPackage) {
        return (
            <div className="flex flex-col h-full">
                <DashboardHeader title="Not Found" icon="GitBranch" />
                <div className="flex flex-1 items-center justify-center">
                    Package not found.
                </div>
            </div>
        );
    }

    const convertFileToBase64 = (file: File): Promise<string> => {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.readAsDataURL(file);
            reader.onload = () => resolve(reader.result as string);
            reader.onerror = error => reject(error);
        });
    };

    const handleAddDocument = async (message: string, file: File | null) => {
        if (!selectedPackage) return;

        let fileContent: string | undefined = undefined;
        if (file) {
            try {
                fileContent = await convertFileToBase64(file);
            } catch (e) {
                console.error("Error reading file", e);
                return;
            }
        }

        const newNote = {
            noteMessage: message,
            rowAction: "A",
            ...(file && { fileName: file.name }),
            ...(fileContent && { noteData: fileContent })
        };

        const existingNotes = (selectedPackage.notes || []).map(n => ({ ...n, rowAction: undefined }));
        
        const payload = {
            mainRecordKey: selectedPackage.packageId,
            packages: [{
                ...selectedPackage,
                notes: [...existingNotes, newNote],
                rowAction: "C"
            }],
            transactionType: "PKG_MAINT"
        };

        await mutation.mutateAsync({ 
            endpoint: '/packageMaint/write', 
            payload,
            successMessage: "Document added successfully"
        });
    };

    const handleUpdatePackage = (updates: Partial<RawPackage>) => {
        setDraftPackage(prev => prev ? { ...prev, ...updates } : updates as RawPackage);
    };

    const handleSave = async () => {
        if (selectedPackage) {
            const payload = {
                mainRecordKey: isNew ? 'NEW' : selectedPackage.packageId,
                packages: [{
                    ...selectedPackage,
                    rowAction: "C"
                }],
                transactionType: "PKG_MAINT"
            };

            const response = await mutation.mutateAsync({ 
                endpoint: '/packageMaint/write', 
                payload,
                successMessage: "Package saved successfully"
            }) as any;
            
            if (isNew) {
                const newId = response.mainRecordKey; 
                const targetId = (newId && newId !== 'NEW') ? newId : selectedPackage.masterPackageId;
                
                if (targetId) {
                    navigate({ to: '/workflow/package/$id', params: { id: targetId } });
                }
            }
        }
    };

    const handleDeleteNote = async (noteId: string) => {
        if (!selectedPackage) return;
        
        const payload = {
            mainRecordKey: selectedPackage.packageId,
            packages: [{
                ...selectedPackage,
                notes: (selectedPackage.notes || []).filter(note => 
                    note.noteId !== noteId && note.noteMessage !== noteId
                ),
                rowAction: "C"
            }],
            transactionType: "PKG_MAINT"
        };
        
        await mutation.mutateAsync({ 
            endpoint: '/packageMaint/write', 
            payload,
            successMessage: "Note deleted successfully"
        });
    };

    const handleClone = async (newName: string, archiveExisting: boolean) => {
        if (selectedPackage) {
            const payload = {
                mainRecordKey: selectedPackage.packageId,
                packages: [{
                    ...selectedPackage,
                    cloneExternalPackageId: newName,
                    allowArchive: archiveExisting ? "Y" : "N",
                    rowAction: "C"
                }],
                transactionType: "CLONE"
            };

            const response = await mutation.mutateAsync({ 
                endpoint: '/packageMaint/write', 
                payload,
                successMessage: "Package cloned successfully"
            }) as any;
            
            const newPackageId = response.mainRecordKey;
            if (newPackageId) {
                navigate({ to: '/workflow/package/$id', params: { id: newPackageId } });
            }
        }
    };

    const handleReset = async () => {
        if (selectedPackage) {
            const payload = {
                mainRecordKey: selectedPackage.packageId,
                packages: [{
                    ...selectedPackage,
                    rowAction: "C"
                }],
                transactionType: "CLEAR"
            };
            await mutation.mutateAsync({ 
                endpoint: '/packageMaint/write', 
                payload,
                successMessage: "Package reset successfully"
            });
        }
    };

    const handleRefreshSnapshots = async () => {
        if (selectedPackage) {
            const payload = {
                mainRecordKey: selectedPackage.packageId,
                packages: [{
                    ...selectedPackage,
                    rowAction: "C"
                }],
                transactionType: "REFRESH"
            };
            await mutation.mutateAsync({ 
                endpoint: '/packageMaint/write', 
                payload,
                successMessage: "Snapshots refreshed successfully"
            });
        }
    };

    return (
        <div className="flex flex-col h-full overflow-hidden">
            <DashboardHeader 
                icon="GitBranch" 
                title={isNew ? "Create New Package" : `${selectedPackage.masterPackageId}`}
            >
                <div className="flex w-full items-center justify-between gap-4">
                    <div className="flex flex-row gap-0.5">
                        <CustomBreadcrumb 
                            items={[
                                { label: "My Open Packages", href: "/workflow/package" },
                                { label: isNew ? "New Package" : `${selectedPackage.masterPackageId}` }
                            ]} 
                        />
                    </div>
                </div>
            </DashboardHeader>
            <div className="flex-1">
                <PackageDetailView 
                    packageData={selectedPackage}
                    onAddDocument={handleAddDocument}
                    onSave={handleSave}
                    onDeleteNote={handleDeleteNote}
                    onClone={handleClone}
                    onReset={handleReset}
                    onRefreshSnapshots={handleRefreshSnapshots}
                    isActionLoading={mutation.isPending}
                    isNew={isNew}
                    onUpdatePackage={handleUpdatePackage}
                />
            </div>
        </div>
    );
}

export default PackageDetailPage;
