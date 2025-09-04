import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    selectedDate: '',
    selectedEndDate: '',
    preSelectedDate: '',
    preSelectedEndDate: '',
};

const mainFiltersInitialState = {
    selectedDate: '',
    selectedEndDate: '',
};

const preFiltersInitialState = {
    preSelectedDate: '',
    preSelectedEndDate: '',
};

const filterSlice = createSlice({
    name: 'filters',
    initialState,
    reducers: {
        setSelectedDate: (state, action) => { state.selectedDate = action.payload; },
        setSelectedEndDate: (state, action) => { state.selectedEndDate = action.payload; },
        setPreSelectedDate: (state, action) => { state.preSelectedDate = action.payload; },
        setPreSelectedEndDate: (state, action) => { state.preSelectedEndDate = action.payload; },
        resetFilters: () => initialState, // Reset all filters,
        resetMainFilters: (state, action) => {
            const username = action.payload?.username;  // Get the username from the action payload if available
            Object.assign(state, mainFiltersInitialState); // Reset to the default state
            state.selectedTechnicianInstaller = username || ''; // If username is provided, set it, otherwise keep it as ''
          },
        resetPreFilters: (state) =>{Object.assign(state, preFiltersInitialState);},
        resetPagination:  () => initialState
    }
});

export const {
    setSelectedDate,
    setSelectedEndDate,
    setPreSelectedDate,
    setPreSelectedEndDate,
    resetFilters,
    resetMainFilters,
    resetPreFilters,
} = filterSlice.actions;

export default filterSlice.reducer;
