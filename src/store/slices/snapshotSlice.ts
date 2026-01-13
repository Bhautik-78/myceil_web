import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import axiosInstance from '@/lib/axios';
import { 
    SnapshotInitResponse, 
    SnapshotState, 
    AutoCompleteResponse, 
    DatasetInfo,
    AutoCompleteResult,
    LookupResponse,
    KeyValueInputField
} from '@/app/(dashboard)/workflow/package/[id]/snapshot/types';

const initialState: SnapshotState = {
    environments: [],
    profiles: [],
    targetPipelines: [],
    currentStep: 1,
    loading: false,
    error: null,
    
    sourceEnvironment: '',
    selectedDataset: null,
    selectedProfile: '',
    
    datasetInfo: null,
    keyValueInputs: [],
    lookupResults: [],
    lookupLoading: false,
    searching: false,
    searchResults: [],
    
    threads: 1,
    maxResults: 0,
    autoDeployTarget: '',
    scheduleDate: new Date().toISOString(),
    batchServer: '',
    predecessorJob: '',
};

export const fetchSnapshotInit = createAsyncThunk(
    'snapshot/fetchInit',
    async (payload: { dataset: string; environmentTypeMode: string }, { rejectWithValue }) => {
        try {
            const response = await axiosInstance.post('/snapshotMaint/read', {
                requestContext: {
                    isBatch: false,
                    isDebugMode: false,
                    contextUser: "rchavan@myceli.com",
                    environmentTypeMode: payload.environmentTypeMode
                },
                dataset: payload.dataset,
                transactionType: "INIT"
            });
            return response as unknown as SnapshotInitResponse;
        } catch (error: any) {
            return rejectWithValue(error.response?.data?.message || 'Failed to initialize snapshot');
        }
    }
);

export const searchDatasets = createAsyncThunk(
    'snapshot/searchDatasets',
    async (payload: { term: string; environmentTypeMode: string }, { signal }) => {
        const response = await axiosInstance.post('/snapshotMaint/autoComplete', {
            requestContext: {
                isBatch: false,
                isDebugMode: false,
                contextUser: "rchavan@myceli.com",
                environmentTypeMode: payload.environmentTypeMode
            },
            autoCompleteSource: "DATASET_BY_TYPE",
            term: `${payload.term}|Y`
        }, { signal });
        return response as unknown as AutoCompleteResponse;
    }
);

export const fetchLookupList = createAsyncThunk(
    'snapshot/fetchLookupList',
    async (payload: { 
        sourceEnvironment: string; 
        lookupTableName: string; 
        lookupColumnName: string;
        environmentTypeMode: string;
    }) => {
        const response = await axiosInstance.post('/snapshotMaint/read', {
            sourceEnvironment: payload.sourceEnvironment,
            lookupTableName: payload.lookupTableName,
            lookupColumnName: payload.lookupColumnName,
            lookupFieldCompositeMap: [
                { fieldName: payload.lookupColumnName, fieldValue: "" },
                { fieldName: "", fieldValue: "" },
                { fieldName: "", fieldValue: "" },
                { fieldName: "", fieldValue: "" },
                {}
            ],
            transactionType: "LOOKUP_LIST",
            requestContext: {
                isBatch: false,
                isDebugMode: false,
                contextUser: "rchavan@myceli.com",
                environmentTypeMode: payload.environmentTypeMode
            }
        });
        return response as unknown as LookupResponse;
    }
);

export const createSnapshot = createAsyncThunk(
    'snapshot/create',
    async (payload: {
        packageId: string;
        sourceEnvironment: string;
        dataset: string;
        datasetDisplay: AutoCompleteResult;
        keyValueInput: KeyValueInputField[];
        datasetInfo: DatasetInfo;
        threads: number;
        scheduleDate: string;
        environmentTypeMode: string;
        processingOption?: "R" | "B";
    }, { rejectWithValue }) => {
        try {
            const processingOption = payload.processingOption || "R";
            // Validate first
            await axiosInstance.post('/snapshotMaint/validate', {
                packageId: payload.packageId,
                processingOption: processingOption,
                numberOfThreads: payload.threads,
                minThreads: 1,
                maxThreads: 99,
                maxRows: 0,
                scheduleDateTime: payload.scheduleDate,
                coalescePreconditions: "N",
                ignoreProfileFilters: "N",
                sourceEnvironment: payload.sourceEnvironment,
                datasetDisplay: payload.datasetDisplay,
                dataset: payload.dataset,
                keyValueInput: payload.keyValueInput,
                datasetInfo: payload.datasetInfo,
                transactionType: "SNAPSHOT_MAINT",
                requestContext: {
                    isBatch: false,
                    isDebugMode: false,
                    contextUser: "rchavan@myceli.com",
                    environmentTypeMode: payload.environmentTypeMode
                }
            });

            // Then Write
            const response = await axiosInstance.post('/snapshotMaint/write', {
                packageId: payload.packageId,
                processingOption: processingOption,
                numberOfThreads: payload.threads,
                minThreads: 1,
                maxThreads: 99,
                maxRows: 0,
                scheduleDateTime: payload.scheduleDate,
                coalescePreconditions: "N",
                ignoreProfileFilters: "N",
                sourceEnvironment: payload.sourceEnvironment,
                datasetDisplay: payload.datasetDisplay,
                dataset: payload.dataset,
                keyValueInput: payload.keyValueInput,
                datasetInfo: payload.datasetInfo,
                transactionType: "SNAPSHOT_MAINT",
                requestContext: {
                    isBatch: false,
                    isDebugMode: false,
                    contextUser: "rchavan@myceli.com",
                    environmentTypeMode: payload.environmentTypeMode
                }
            });
            return response.data;
        } catch (error: any) {
            return rejectWithValue(error.response?.data?.message || 'Failed to create snapshot');
        }
    }
);

const snapshotSlice = createSlice({
    name: 'snapshot',
    initialState,
    reducers: {
        setStep: (state, action: PayloadAction<number>) => {
            state.currentStep = action.payload;
        },
        updateForm: (state, action: PayloadAction<Partial<SnapshotState>>) => {
            return { ...state, ...action.payload };
        },
        resetSnapshotState: () => initialState,
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchSnapshotInit.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchSnapshotInit.fulfilled, (state, action) => {
                state.loading = false;
                state.environments = action.payload.environmentListWork || [];
                state.profiles = action.payload.conversionMappingsListWork || [];
                state.targetPipelines = action.payload.targetPipelineEnvListWork || [];
                
                // Auto-select first environment if not set
                if (state.environments.length > 0 && !state.sourceEnvironment) {
                    state.sourceEnvironment = state.environments[0].environmentName;
                }
                
                // Auto-select first profile if not set
                if (state.profiles.length > 0 && !state.selectedProfile) {
                    state.selectedProfile = state.profiles[0].conversionMapping;
                }

                if (action.payload.datasetInfoListWork?.length > 0) {
                    state.datasetInfo = action.payload.datasetInfoListWork[0];
                    state.keyValueInputs = (state.datasetInfo.lookupFields || state.datasetInfo.keyFields).map(field => ({
                        fieldName: field,
                        fieldValue: ""
                    }));
                }
            })
            .addCase(fetchSnapshotInit.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            })
            .addCase(fetchLookupList.pending, (state) => {
                state.lookupLoading = true;
            })
            .addCase(fetchLookupList.fulfilled, (state, action) => {
                state.lookupLoading = false;
                state.lookupResults = action.payload.lookupValueListWork;
            })
            .addCase(fetchLookupList.rejected, (state) => {
                state.lookupLoading = false;
            })
            .addCase(createSnapshot.pending, (state) => {
                state.loading = true;
            })
            .addCase(createSnapshot.fulfilled, (state) => {
                state.loading = false;
            })
            .addCase(createSnapshot.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            })
            .addCase(searchDatasets.pending, (state) => {
                state.searching = true;
            })
            .addCase(searchDatasets.fulfilled, (state, action) => {
                state.searching = false;
                state.searchResults = action.payload.results;
            })
            .addCase(searchDatasets.rejected, (state) => {
                state.searching = false;
            });
    }
});

export const { 
    setStep, 
    updateForm,
    resetSnapshotState 
} = snapshotSlice.actions;

export default snapshotSlice.reducer;
