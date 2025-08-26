import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    selectedDay: '',
    selectedMonth: '',
    selectedYear: '',
    selectedUser: '',
    selectedTechnicianInstaller: '',
    statusFilter: 'All',
    search: '',
    preSelectedUser:'',
    preStatusFilter:'All',
    preSearch:'',
    paginationState: {
        pageNumber:null,
        pageName:null
    }
};

const mainFiltersInitialState = {
    selectedDay: '',
    selectedMonth: '',
    selectedYear: '',
    selectedUser: '',
    selectedTechnicianInstaller: '',
    statusFilter: 'All',
    search: ''
};

const preFiltersInitialState = {
    preSelectedUser:'',
    preStatusFilter:'All',
    preSearch:''
};

const filterSlice = createSlice({
    name: 'filters',
    initialState,
    reducers: {
        setSelectedDay: (state, action) => { state.selectedDay = action.payload; },
        setSelectedMonth: (state, action) => { state.selectedMonth = action.payload; },
        setSelectedYear: (state, action) => { state.selectedYear = action.payload; },
        setSelectedUser: (state, action) => { state.selectedUser = action.payload; },
        setSelectedTechnicianInstaller: (state, action) => { state.selectedTechnicianInstaller = action.payload; },
        setStatusFilter: (state, action) => { state.statusFilter = action.payload; },
        setSearch: (state, action) => { state.search = action.payload; },
        setPreSelectedUser: (state,action) => {state.preSelectedUser = action.payload; },
        setPreStatusFilter: (state, action) =>{state.preStatusFilter = action.payload; },
        setPreSearch : (state, action) =>{state.preSearch = action.payload},
        setPagination : (state, action) => {state.paginationState = action.payload},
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
    setSelectedDay,
    setSelectedMonth,
    setSelectedYear,
    setSelectedUser,
    setSelectedTechnicianInstaller,
    setStatusFilter,
    setSearch,
    setPreSelectedUser,
    setPreStatusFilter,
    setPreSearch,
    resetFilters,
    resetMainFilters,
    resetPreFilters,
    setPagination
} = filterSlice.actions;

export default filterSlice.reducer;
