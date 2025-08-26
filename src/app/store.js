import { configureStore } from '@reduxjs/toolkit';
import { persistStore, persistReducer } from 'redux-persist';
import storage from 'redux-persist/lib/storage'; // defaults to localStorage for web
import { setupListeners } from '@reduxjs/toolkit/query';
import { apiSlice } from './api/apiSlice';
import authReducer from '../features/auth/authSlice';
import filterReducer from '../app/slices/filterSlice'

// Configuration for redux-persist
const persistConfig = {
    key: 'root', // Key for local storage
    storage,     // Storage mechanism (localStorage in this case)
};

// Wrap the auth reducer with persistReducer
const persistedAuthReducer = persistReducer(persistConfig, authReducer);
// const persistedFilterReducer = persistReducer({ key: 'filters', storage }, filterReducer);

// Configure the store
const store = configureStore({
    reducer: {
        [apiSlice.reducerPath]: apiSlice.reducer,
        auth: persistedAuthReducer, // Use the persisted auth reducer
        filters: filterReducer,
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: false, // Disable serializable check for redux-persist
        }).concat(apiSlice.middleware),
    devTools: true,
});

// Create the persistor
const persistor = persistStore(store);

// Enable listeners for RTK Query features
setupListeners(store.dispatch);

export { store, persistor };
