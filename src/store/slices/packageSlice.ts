import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface PackageState {
    // We are gradually moving this state to TanStack Query.
    // Keeping these for now if some parts of the app still depend on them, 
    // but they should be empty as data is now fetched via usePackages/usePackageById.
    packageTypes: any[];
    sourceControlListWork: any[];
    loading: boolean;
    error: string | null;
}

const initialState: PackageState = {
    packageTypes: [],
    sourceControlListWork: [],
    loading: false,
    error: null,
};

const packageSlice = createSlice({
    name: 'package',
    initialState,
    reducers: {
        // Keeping minimal reducers if needed, but aiming for zero dependencies on Redux for package data
        setPackageTypes: (state, action: PayloadAction<any[]>) => {
            state.packageTypes = action.payload;
        },
        setSourceControlList: (state, action: PayloadAction<any[]>) => {
            state.sourceControlListWork = action.payload;
        },
    }
});

export const { setPackageTypes, setSourceControlList } = packageSlice.actions;
export default packageSlice.reducer;
