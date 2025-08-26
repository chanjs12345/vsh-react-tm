import { createSelector, createEntityAdapter } from "@reduxjs/toolkit";
import { apiSlice } from "../api/apiSlice";

const infosAdapter = createEntityAdapter({});

const initialState = infosAdapter.getInitialState();

export const infoApiSlice = apiSlice.injectEndpoints({
    endpoints: builder => ({
        getInfos: builder.query({
            query: ()=> '/info',
            validateStatus: (response, result) => {
                console.log(result);
                return response.status === 200 && !result.error;
            },
            transformResponse: responseData => {
                // No need to remap 'id' since it's already provided
                return infosAdapter.setAll(initialState, responseData);
            },
            providesTags: (result) => 
                result?.ids
                    ? [{ type: 'Info', id: 'LIST' }, ...result.ids.map(id => ({ type: 'Info', id }))]
                    : [{ type: 'Info', id: 'LIST' }]
        }),
        addInfo: builder.mutation({
            query: ({ body, token }) => ({
                url: `/info`,
                method: 'POST',
                body,
                headers: {
                    'Authorization': `Bearer ${token}`, 
                },
            }),
            invalidatesTags: [{ type: 'Info', id: 'LIST' }],
        }),
    })
});

export const { useGetInfosQuery } = infoApiSlice;

const selectInfosResult = infoApiSlice.endpoints.getInfos.select();

const selectInfosData = createSelector(
    selectInfosResult,
    infosResult => infosResult.data
);

export const {
    selectAll: selectAllInfos,
    selectById: selectInfoById,
    selectIds: selectInfoIds
} = infosAdapter.getSelectors(state => selectInfosData(state) ?? initialState);
