import { configureStore } from '@reduxjs/toolkit';
import packageReducer from './slices/packageSlice';
import globalReducer from './slices/globalSlice';
import snapshotReducer from './slices/snapshotSlice';
import releaseReducer from './slices/releaseSlice';

export const store = configureStore({
    reducer: {
        package: packageReducer,
        global: globalReducer,
        snapshot: snapshotReducer,
        release: releaseReducer,
    },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
