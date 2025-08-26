import { createSelector, createEntityAdapter } from "@reduxjs/toolkit";
import { apiSlice } from "../api/apiSlice";

const usersAdapter = createEntityAdapter({});

const initialState = usersAdapter.getInitialState();

export const userApiSlice = apiSlice.injectEndpoints({
    endpoints: builder => ({
        getUsers: builder.query({
            query: () => '/user',
            validateStatus: (response, result) => {
                console.log(result);
                return response.status === 200 && !result.error;
            },
            transformResponse: responseData => {
                // No need to remap 'id' since it's already provided
                // console.log("Raw API response:", responseData); 
                const users = usersAdapter.setAll(initialState, responseData);

                // console.log(`initial API:`, users)
                return users;
            },
            providesTags: (result) => 
                result?.ids
                    ? [{ type: 'User', id: 'LIST' }, ...result.ids.map(id => ({ type: 'User', id }))]
                    : [{ type: 'User', id: 'LIST' }]
        })
    })
});

export const { useGetUsersQuery } = userApiSlice;

const selectUsersResult = userApiSlice.endpoints.getUsers.select();

const selectUsersData = createSelector(
    selectUsersResult,
    usersResult => usersResult.data
);

export const selectAssignedToUsers = createSelector(
    [
        state => selectUsersData(state), // Select user data from the state
        (state, assignedTo) => assignedTo // Pass `assigned_to` as an argument
    ],
    (users, assignedTo) => {
        if (!assignedTo) return []; // If no users are assigned, return an empty array
        return assignedTo.map(userId => users?.entities[userId]?.username || 'Unknown User');
    }
);


export const {
    selectAll: selectAllUsers,
    selectById: selectUserById,
    selectIds: selectUserIds
} = usersAdapter.getSelectors(state => selectUsersData(state) ?? initialState);
