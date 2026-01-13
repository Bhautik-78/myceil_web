import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface ReleaseState {
    // We keep minimal state if needed for UI transitions or cross-page communication
    // But most data is now managed by TanStack Query
    lastRefreshed: string | null;
}

const initialState: ReleaseState = {
    lastRefreshed: null,
};

const releaseSlice = createSlice({
    name: 'release',
    initialState,
    reducers: {
        setLastRefreshed: (state, action: PayloadAction<string>) => {
            state.lastRefreshed = action.payload;
        },
        clearReleaseState: (state) => {
            state.lastRefreshed = null;
        }
    }
});

export const { setLastRefreshed, clearReleaseState } = releaseSlice.actions;
export default releaseSlice.reducer;
