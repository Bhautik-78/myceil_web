import { usePackageMutation } from "@/hooks/usePackageMutations";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";

interface ArchiveDialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  selectedPackageIds: string[];
}

export function ArchiveDialog({ isOpen, onOpenChange, selectedPackageIds }: ArchiveDialogProps) {
  const mutation = usePackageMutation();

  const handleArchive = async () => {
    try {
      const payload = {
          packages: selectedPackageIds.map(id => ({ packageId: id, isSelected: "Y" })),
          packageStatus: "ARCHIVED",
          transactionType: "PKG_MAINT"
      };
      await mutation.mutateAsync({ 
          endpoint: '/landingMaint/write', 
          payload,
          successMessage: `Successfully archived ${selectedPackageIds.length} package(s)`
      });
      onOpenChange(false);
    } catch (error: any) {
      // toast already handled by mutation hook
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Archive Package(s)</DialogTitle>
          <DialogDescription>
            Are you sure you want to archive {selectedPackageIds.length} selected package(s)? 
            This action can be undone later from the Archive tab.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button 
            variant="destructive" 
            onClick={handleArchive}
            disabled={mutation.isPending}
          >
            {mutation.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Archive
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
