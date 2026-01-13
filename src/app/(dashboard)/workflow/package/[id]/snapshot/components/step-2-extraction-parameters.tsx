import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { 
    updateForm, 
    setStep,
    fetchLookupList
} from "@/store/slices/snapshotSlice";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Telescope, Search } from "lucide-react";
import { useState } from "react";
import { LookupHelpersDialog } from "./lookup-helpers-dialog";

export function Step2ExtractionParameters() {
    const dispatch = useAppDispatch();
    const { 
        datasetInfo, 
        keyValueInputs, 
        sourceEnvironment 
    } = useAppSelector((state) => state.snapshot);
    
    const [lookupOpen, setLookupOpen] = useState(false);
    const [activeFieldIndex, setActiveFieldIndex] = useState<number | null>(null);

    const handleKeyValueChange = (index: number, value: string) => {
        const newInputs = [...keyValueInputs];
        newInputs[index] = { ...newInputs[index], fieldValue: value };
        dispatch(updateForm({ keyValueInputs: newInputs }));
    };

    const handleOpenLookup = (index: number) => {
        if (!datasetInfo) return;
        setActiveFieldIndex(index);
        dispatch(fetchLookupList({
            sourceEnvironment,
            lookupTableName: datasetInfo.primaryTableName,
            lookupColumnName: keyValueInputs[index].fieldName,
            environmentTypeMode: "C2M25x"
        }));
        setLookupOpen(true);
    };

    const handleSelectLookup = (value: string) => {
        if (activeFieldIndex !== null) {
            handleKeyValueChange(activeFieldIndex, value);
        }
        setLookupOpen(false);
    };

    return (
        <div className="max-w-md mx-auto space-y-8 py-8">
            <div className="space-y-6">
                <div className="space-y-1.5">
                    <Label className="text-sm font-medium ">Query-Based Selection</Label>
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4" />
                        <Input 
                            placeholder="Search..." 
                            className="h-10 pl-10 bg-white ring-offset-0 focus-visible:ring-0 focus-visible:ring-offset-0"
                        />
                    </div>
                </div>

                <div className="space-y-4 pt-2">
                    {keyValueInputs.map((input, index) => (
                        <div key={index} className="space-y-1.5">
                            <Label className="text-sm font-medium">{input.fieldName}</Label>
                            <div className="flex items-center gap-2">
                                <div className="flex-1">
                                    <Input 
                                        value={input.fieldValue} 
                                        onChange={(e) => handleKeyValueChange(index, e.target.value)}
                                        className="h-10 "
                                        placeholder="Search..."
                                    />
                                </div>
                                <Button 
                                    variant="secondary" 
                                    size="icon" 
                                    className="h-10 w-10"
                                    onClick={() => handleOpenLookup(index)}
                                >
                                    <Telescope className="h-5 w-5" />
                                </Button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="flex items-center justify-between gap-4 pt-4">
                <Button 
                    variant="secondary" 
                    className="h-10 px-10 "
                    onClick={() => dispatch(setStep(1))}
                >
                    Back
                </Button>
                <Button 
                    className="h-10 px-10"
                    onClick={() => dispatch(setStep(3))}
                >
                    Continue
                </Button>
            </div>

            {lookupOpen && (
                <LookupHelpersDialog 
                    isOpen={lookupOpen} 
                    onClose={() => setLookupOpen(false)}
                    onSelect={handleSelectLookup}
                />
            )}
        </div>
    );
}
