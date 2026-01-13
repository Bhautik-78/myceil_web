import { useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";
import { useState, useMemo, useEffect } from "react";

import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { 
    updateForm, 
    setStep,
    createSnapshot,
    resetSnapshotState,
    fetchSnapshotInit
} from "@/store/slices/snapshotSlice";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { 
    Select, 
    SelectContent, 
    SelectItem, 
    SelectTrigger, 
    SelectValue 
} from "@/components/ui/select";
import { 
    Calendar as CalendarIcon,
    Loader2 
} from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { 
    cn,
    formatDate,
    formatTime,
    isSameDay,
    isBeforeDate,
    setDateTime
} from "@/lib/utils";

interface Step3Props {
    packageId: string;
}

export function Step3ProcessingOptions({ packageId }: Step3Props) {
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const { 
        threads, 
        maxResults, 
        autoDeployTarget,
        scheduleDate,
        batchServer,
        predecessorJob,
        loading,
        sourceEnvironment,
        selectedDataset,
        keyValueInputs,
        datasetInfo,
        targetPipelines
    } = useAppSelector((state) => state.snapshot);

    const [mode, setMode] = useState<'realtime' | 'batch'>('realtime');
    
    // Initialize local state from redux or default to now
    const initialDate = scheduleDate ? new Date(scheduleDate) : new Date();
    const [date, setDate] = useState<Date | undefined>(initialDate);
    // Ensure time matches the scheduleDate or defaults to current time
    const [time, setTime] = useState<string>(formatTime(initialDate));

    // Sync local date/time changes to Redux
    useEffect(() => {
        if (date && time) {
            const [hours, minutes] = time.split(':').map(Number);
            const newDate = setDateTime(date, hours, minutes);
            dispatch(updateForm({ scheduleDate: newDate.toISOString() }));
        }
    }, [date, time, dispatch]);

    // Generate time options
    const timeOptions = useMemo(() => {
        const times = [];
        for (let h = 0; h < 24; h++) {
            for (let m = 0; m < 60; m++) {
                times.push(`${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}`);
            }
        }
        
        if (date && isSameDay(date, new Date())) {
            // Add a small buffer or just use current minute
            const currentTimeStr = formatTime(new Date());
            return times.filter(t => t >= currentTimeStr);
        }
        
        return times;
    }, [date]);

    // Ensure valid time selection if date changes to today and selected time is in past
    useEffect(() => {
        if (date && isSameDay(date, new Date())) {
            const current = formatTime(new Date());
            if (time < current) {
                setTime(current);
            }
        }
    }, [date, time]);

    const handleTakeSnapshot = () => {
        dispatch(resetSnapshotState());
        // Initialize with dummy dataset as per api3.md
        dispatch(fetchSnapshotInit({ dataset: "XXXXXXXXXXXX", environmentTypeMode: "C2M25x" }));
        navigate({ to: `/workflow/package/${packageId}/snapshot` });
    };

    const handleSubmit = async () => {
        if (!selectedDataset || !datasetInfo) return;
        
        try {
            await dispatch(createSnapshot({
                packageId,
                sourceEnvironment,
                dataset: selectedDataset.id,
                datasetDisplay: selectedDataset,
                keyValueInput: keyValueInputs,
                datasetInfo: datasetInfo,
                threads: mode === 'batch' ? threads : 1, // Default threads for RT?
                scheduleDate,
                environmentTypeMode: "C2M25x",
                processingOption: mode === 'realtime' ? 'R' : 'B'
            })).unwrap();
            toast.success("Snapshot creation started successfully");
            navigate({ to: `/workflow/package/${packageId}` });
        } catch (error: any) {
            toast.error(error || "Failed to create snapshot");
        }
    };

    return (
        <div className="max-w-md mx-auto space-y-8 py-8">
            <div className="space-y-6">
                {/* Mode Selection */}
                <div className="p-1 bg-muted rounded-lg grid grid-cols-2 gap-1">
                    <button
                        onClick={() => setMode('realtime')}
                        className={cn(
                            "py-2 text-sm font-medium rounded-md transition-all",
                            mode === 'realtime' 
                                ? "bg-background shadow-sm text-foreground" 
                                : "text-muted-foreground hover:bg-background/50"
                        )}
                    >
                        Realtime
                    </button>
                    <button
                        onClick={() => setMode('batch')}
                        className={cn(
                            "py-2 text-sm font-medium rounded-md transition-all",
                            mode === 'batch' 
                                ? "bg-background shadow-sm text-foreground" 
                                : "text-muted-foreground hover:bg-background/50"
                        )}
                    >
                        Batch Processing
                    </button>
                </div>

                {/* Batch Options */}
                {mode === 'batch' && (
                    <div className="space-y-6 animate-in fade-in slide-in-from-top-2 duration-200">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-1.5">
                                <Label>Threads</Label>
                                <Input 
                                    type="number" 
                                    value={threads} 
                                    onChange={(e) => dispatch(updateForm({ threads: parseInt(e.target.value) }))}
                                />
                            </div>

                            <div className="space-y-1.5">
                                <Label>Max Results</Label>
                                <Input 
                                    type="number" 
                                    value={maxResults || ""} 
                                    onChange={(e) => dispatch(e.target.value ? updateForm({ maxResults: parseInt(e.target.value) }) : updateForm({ maxResults: 0 }))}
                                    placeholder="0"
                                />
                            </div>
                        </div>

                        <div className="space-y-1.5">
                            <Label>Schedule Data</Label>
                            <div className="flex items-center border rounded-md focus-within:ring-1 focus-within:ring-ring">
                                <Popover>
                                    <PopoverTrigger asChild>
                                        <Button
                                            variant={"ghost"}
                                            className={cn(
                                                "w-full justify-start text-left font-normal h-10 rounded-none rounded-l-md px-3 hover:bg-transparent",
                                                !date && "text-muted-foreground"
                                            )}
                                        >
                                            <CalendarIcon className="mr-2 h-4 w-4" />
                                            {date ? formatDate(date) : <span>Pick a date</span>}
                                        </Button>
                                    </PopoverTrigger>
                                    <PopoverContent className="w-auto p-0">
                                        <Calendar
                                            mode="single"
                                            selected={date}
                                            onSelect={setDate}
                                            initialFocus
                                            disabled={(date) => isBeforeDate(date, new Date()) && !isSameDay(date, new Date())}
                                        />
                                    </PopoverContent>
                                </Popover>
                                <div className="h-6 w-px bg-border" />
                                <Select value={time} onValueChange={setTime}>
                                    <SelectTrigger className="w-[120px] border-0 shadow-none focus:ring-0 rounded-none rounded-r-md h-10">
                                        <SelectValue placeholder="Time" />
                                    </SelectTrigger>
                                    <SelectContent className="h-60">
                                        {timeOptions.map((t) => (
                                            <SelectItem key={t} value={t}>
                                                {t}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>

                        <div className="space-y-1.5">
                            <Label>Batch Server</Label>
                            <Select 
                                value={batchServer}
                                onValueChange={(val) => dispatch(updateForm({ batchServer: val }))}
                            >
                                <SelectTrigger>
                                    <SelectValue placeholder="Select" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="localhost.1073">localhost.1073</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="space-y-1.5">
                            <Label>Predecessor Job</Label>
                            <Select 
                                value={predecessorJob}
                                onValueChange={(val) => dispatch(updateForm({ predecessorJob: val }))}
                            >
                                <SelectTrigger>
                                    <SelectValue placeholder="Select" />
                                </SelectTrigger>
                                <SelectContent>
                                    {/* Empty for now */}
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                )}

                {/* Common Options (always visible if applicable, or maybe just Batch? user said 'input fields belongs to batch processing') 
                   Wait, 'Auto-deploy to Target' was in the list. Is it Batch only?
                   User said "these input fields belongs to batch processing", and listed Threads, Max Results, Schedule Data, Batch Server, Predecessor Job.
                   Auto-deploy might be general. But it was in the middle of the fields.
                   The block quoted by user included Auto-deploy.
                   "if user continue with realtime we don't show any input fields"
                   "we can directly submit the form"
                   So Realtime = NO INPUTS. Just Submit button.
                   Okay, I will hide Auto-deploy as well for Realtime.
                */}

                {mode === 'batch' && (
                    <div className="space-y-1.5">
                        <Label>Auto-deploy to Target</Label>
                        <Select 
                            value={autoDeployTarget}
                            onValueChange={(val) => dispatch(updateForm({ autoDeployTarget: val }))}
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="Select" />
                            </SelectTrigger>
                            <SelectContent>
                                {targetPipelines.map((pipe) => (
                                    <SelectItem key={pipe.pipelineEnvId} value={pipe.pipelineEnvId}>
                                        {pipe?.pipelineId + " - " + pipe?.displayText}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                )}
            </div>

            <div className="flex items-center justify-center gap-4 pt-4">
                <Button 
                    variant="secondary" 
                    className="w-1/3"
                    onClick={() => dispatch(setStep(2))}
                >
                    Back
                </Button>
                <Button 
                    className="w-1/3"
                    onClick={handleSubmit}
                    disabled={loading}
                >
                    {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    {mode === 'realtime' ? 'Take Snapshot' : 'Schedule Snapshot'}
                </Button>
            </div>
        </div>
    );
}

