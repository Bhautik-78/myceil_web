import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { TargetDefinition } from '@/app/(dashboard)/workflow/package/types';

export interface RequestContext {
    isBatch: boolean;
    isDebugMode: boolean;
    contextUser: string;
    environmentTypeMode: string;
}

export interface GlobalState {
    targetDefinitions: TargetDefinition[];
    requestContext: RequestContext;
}

const initialState: GlobalState = {
    targetDefinitions: [],
    requestContext: {
        isBatch: false,
        isDebugMode: false,
        contextUser: "rchavan@myceli.com",
        environmentTypeMode: "C2M25x"
    }
};

const globalSlice = createSlice({
    name: 'global',
    initialState,
    reducers: {
        setRequestContext: (state, action: PayloadAction<Partial<RequestContext>>) => {
            state.requestContext = { ...state.requestContext, ...action.payload };
        },
        setTargetDefinitions: (state, action: PayloadAction<TargetDefinition[]>) => {
            state.targetDefinitions = action.payload;
        }
    },
});

export const { setRequestContext, setTargetDefinitions } = globalSlice.actions;
export const selectRequestContext = (state: { global: GlobalState }) => state.global.requestContext;

export default globalSlice.reducer;
