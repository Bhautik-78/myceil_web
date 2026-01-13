"use client";

import * as React from "react";
import { Archive, Check, ChevronDown, CircleX, GitCompareArrows, Plus, X } from "lucide-react";
import { useNavigate } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DashboardHeader } from "@/components/common/layout/header";
import { CustomBreadcrumb } from "@/components/common/custom-breadcrumb";

import { columns } from "@/app/(dashboard)/workflow/package/components/columns";
import { DataTable } from "@/app/(dashboard)/workflow/package/components/data-table";
import {
  LandingResponse,
  mapRawPackageToPackage,
  mapMigrationToPackage
} from "@/app/(dashboard)/workflow/package/types";
import { MigrationDialog } from "@/components/common/migration-dialog";
import { ArchiveDialog } from "@/components/common/archive-dialog";
import { toast } from "sonner";
import { useAppSelector } from "@/store/hooks";
import { usePackageMutation } from "@/hooks/usePackageMutations";
import { ApproveDialog } from "@/components/common/approve-dialog";
import { RejectDialog } from "@/components/common/reject-dialog";

type PackageListProps = {
  landingData: LandingResponse | null;
  loading: boolean;
  error: string | null;
};

export function PackageList({ landingData, loading, error }: PackageListProps) {
  const [bulkOpen, setBulkOpen] = React.useState(false);
  const [activeTab, setActiveTab] = React.useState("all");
  const [rowSelection, setRowSelection] = React.useState<Record<string, boolean>>({});

  const [migrationOpen, setMigrationOpen] = React.useState(false);
  const [archiveOpen, setArchiveOpen] = React.useState(false);
  const [approveOpen, setApproveOpen] = React.useState(false);
  const [rejectOpen, setRejectOpen] = React.useState(false);

  const navigate = useNavigate();
  const mutation = usePackageMutation();

  const selectedCount = Object.keys(rowSelection).filter(key => rowSelection[key]).length;

  const handleTabChange = (value: string) => {
    setActiveTab(value);
    setRowSelection({}); // Reset selection when tab changes
  };

  const allPackages = React.useMemo(() => {
    return (landingData?.myPackages || []).map(mapRawPackageToPackage);
  }, [landingData]);

  // Handle tab removal when data refreshes (e.g., after approval/rejection)
  React.useEffect(() => {
    if (activeTab !== "all" && landingData) {
      const tabExists = landingData.workflowSummary?.some(
        (summary) => summary.refKey === activeTab
      );
      if (!tabExists) {
        setActiveTab("all");
      }
    }
  }, [activeTab, landingData]);

  const targetDefinitions = useAppSelector((state) => state.global.targetDefinitions);

  return (
    <div className="flex flex-1 flex-col transition-all duration-300">
      <DashboardHeader title="My Open Packages" icon="GitBranch">
        <div className="flex w-full items-center justify-between gap-4">
          <div className="flex gap-0.5">
            <CustomBreadcrumb 
              items={[
                { label: "My Open Packages" }
              ]} 
            />
          </div>
          <Button className="gap-2 font-medium px-4" size="lg" onClick={() => navigate({ to: '/workflow/package/$id', params: { id: 'new' } })}>
            <Plus className="h-4 w-4" />
            New Package
          </Button>
        </div>
      </DashboardHeader>

      <div className="flex flex-1 flex-col gap-6 p-6 bg-card">
        <Tabs defaultValue="all" value={activeTab} onValueChange={handleTabChange} className="w-full ">
          <div className="flex items-center justify-between gap-4">
            <TabsList className="rounded-none overflow-x-auto h-auto max-w-full justify-start">
              <TabsTrigger
                value="all"
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary px-4 py-2"
              >
                My Packages
              </TabsTrigger>

              {landingData?.workflowSummary?.map((summary) => (
                <TabsTrigger
                  key={summary.refKey}
                  value={summary.refKey}
                  className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary  px-4 py-2 whitespace-nowrap"
                >
                  {summary.statusDescription} ({summary.targetDefinition})
                </TabsTrigger>
              ))}
            </TabsList>

            <DropdownMenu open={bulkOpen} onOpenChange={setBulkOpen}>
              <DropdownMenuTrigger asChild>
                <Button variant="secondary" className="gap-2 font-medium px-4">
                  Bulk Actions
                  {bulkOpen ? (
                    <X className="h-4 w-4" />
                  ) : (
                    <ChevronDown className="h-4 w-4" />
                  )}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                {activeTab === "all" ? (
                  <>
                    <DropdownMenuItem
                      className="cursor-pointer"
                      onClick={() => setMigrationOpen(true)}
                      disabled={selectedCount === 0}
                    >
                      <GitCompareArrows />
                      Migration Request
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      className="cursor-pointer text-destructive focus:text-destructive"
                      onClick={() => setArchiveOpen(true)}
                      disabled={selectedCount === 0}
                    >
                      <Archive />
                      Archive Package(s)
                    </DropdownMenuItem>
                  </>
                ) : (
                  <>
                    <DropdownMenuItem
                      className="cursor-pointer text-status-success focus:text-status-success"
                      onClick={() => setApproveOpen(true)}
                      disabled={selectedCount === 0}
                    >
                      <Check className="h-4 w-4" />
                      Approve
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      className="cursor-pointer text-status-error focus:text-status-error"
                      onClick={() => setRejectOpen(true)}
                      disabled={selectedCount === 0}
                    >
                      <CircleX className="h-4 w-4" />
                      Reject
                    </DropdownMenuItem>
                  </>
                )}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          <TabsContent value="all" className="mt-4 border-none p-0 outline-none">
            <DataTable
              columns={columns}
              data={allPackages}
              isLoading={loading && !landingData}
              error={error}
              rowSelection={rowSelection}
              onRowSelectionChange={setRowSelection}
            />
          </TabsContent>

          {landingData?.workflowSummary?.map((summary) => (
            <TabsContent key={summary.refKey} value={summary.refKey} className="mt-4 border-none p-0 outline-none">
              <DataTable
                columns={columns}
                data={summary.migrationRequests.map(mapMigrationToPackage)}
                isLoading={loading && !landingData}
                rowSelection={rowSelection}
                onRowSelectionChange={setRowSelection}
              />
            </TabsContent>
          ))}
        </Tabs>
      </div>

      <MigrationDialog
        open={migrationOpen}
        onOpenChange={setMigrationOpen}
        selectedCount={selectedCount}
        targetDefinitions={targetDefinitions}
        onConfirm={async (target, comments) => {
          const selectedPackageIds = Object.keys(rowSelection)
            .filter((key) => rowSelection[key])
            .map((index) => allPackages[parseInt(index)].id);

          try {
            const payload = {
                ...landingData,
                myPackages: landingData?.myPackages.map(pkg => ({
                    ...pkg,
                    isSelected: selectedPackageIds.includes(pkg.packageId) ? "Y" : "N"
                })),
                migrationRequestTarget: target,
                migrationRequestComments: comments,
                transactionType: "MIG_REQUEST"
            };
            await mutation.mutateAsync({ 
                endpoint: '/landingMaint/write', 
                payload,
                successMessage: `Migration request submitted for ${selectedCount} package(s) to ${target}`
            });
            setRowSelection({});
          } catch (error: any) {
            throw error; 
          }
        }}
      />

      <ArchiveDialog
        open={archiveOpen}
        onOpenChange={setArchiveOpen}
        selectedCount={selectedCount}
        onConfirm={async () => {
          const selectedPackageIds = Object.keys(rowSelection)
            .filter((key) => rowSelection[key])
            .map((index) => allPackages[parseInt(index)].id);

          try {
            const payload = {
                ...landingData,
                myPackages: landingData?.myPackages.map(pkg => ({
                    ...pkg,
                    isSelected: selectedPackageIds.includes(pkg.packageId) ? "Y" : "N"
                })),
                packageStatus: "ARCHIVED",
                transactionType: "PKG_MAINT"
            };
            await mutation.mutateAsync({ 
                endpoint: '/landingMaint/write', 
                payload,
                successMessage: `${selectedCount} package(s) archived successfully`
            });
            setRowSelection({});
          } catch (error: any) {
            throw error; 
          }
        }}
      />

      <ApproveDialog
        open={approveOpen}
        onOpenChange={setApproveOpen}
        selectedCount={selectedCount}
        onConfirm={async (comments) => {
          const selectedPackageIds = Object.keys(rowSelection)
            .filter((key) => rowSelection[key])
            .map((index) => {
                const summary = landingData?.workflowSummary?.find(s => s.refKey === activeTab);
                return summary?.migrationRequests[parseInt(index)].packageId || "";
            });

          try {
            const payload = {
                ...landingData,
                transactionType: "WORKFLOW",
                workflowStatus: "APPROVED",
                workflowComments: comments,
                workflowRefKey: activeTab,
                myPackages: landingData?.myPackages.map(pkg => ({ ...pkg, isSelected: "N" })),
                workflowSummary: landingData?.workflowSummary.map(summary => ({
                    ...summary,
                    migrationRequests: summary.migrationRequests.map(req => ({
                        ...req,
                        isSelected: (summary.refKey === activeTab && selectedPackageIds.includes(req.packageId)) ? "Y" : "N"
                    }))
                }))
            };
            await mutation.mutateAsync({ 
                endpoint: '/landingMaint/write', 
                payload,
                successMessage: `${selectedCount} package(s) approved successfully`
            });
            setRowSelection({});
          } catch (error: any) {
            throw error;
          }
        }}
      />

      <RejectDialog
        open={rejectOpen}
        onOpenChange={setRejectOpen}
        selectedCount={selectedCount}
        onConfirm={async (comments) => {
          const selectedPackageIds = Object.keys(rowSelection)
            .filter((key) => rowSelection[key])
            .map((index) => {
                const summary = landingData?.workflowSummary?.find(s => s.refKey === activeTab);
                return summary?.migrationRequests[parseInt(index)].packageId || "";
            });

          try {
            const payload = {
                ...landingData,
                transactionType: "WORKFLOW",
                workflowStatus: "REJECTED",
                workflowComments: comments,
                workflowRefKey: activeTab,
                myPackages: landingData?.myPackages.map(pkg => ({ ...pkg, isSelected: "N" })),
                workflowSummary: landingData?.workflowSummary.map(summary => ({
                    ...summary,
                    migrationRequests: summary.migrationRequests.map(req => ({
                        ...req,
                        isSelected: (summary.refKey === activeTab && selectedPackageIds.includes(req.packageId)) ? "Y" : "N"
                    }))
                }))
            };
            await mutation.mutateAsync({ 
                endpoint: '/landingMaint/write', 
                payload,
                successMessage: `${selectedCount} package(s) rejected successfully`
            });
            setRowSelection({});
          } catch (error: any) {
            throw error;
          }
        }}
      />
    </div>
  );
}
