// reportApiSlice.js

import { createSelector, createEntityAdapter } from "@reduxjs/toolkit";
import { apiSlice } from "../api/apiSlice";

const reportsAdapter = createEntityAdapter();

const initialState = reportsAdapter.getInitialState();

export const reportApiSlice = apiSlice.injectEndpoints({
    endpoints: builder => ({
        getReports: builder.query({
            query: () => '/report',
            validateStatus: (response, result) => {
                console.log(result);
                return response.status === 200 && !result.error;
            },
            transformResponse: responseData => {
                // Transform response to fit the adapter
                return reportsAdapter.setAll(initialState, responseData);
            },
            providesTags: (result) => 
                result?.ids
                    ? [{ type: 'Report', id: 'LIST' }, ...result.ids.map(id => ({ type: 'Report', id }))]
                    : [{ type: 'Report', id: 'LIST' }]
        }),
        updateReport: builder.mutation({
            query: ({ id, ...patch }) => ({
                url: `/report/${id}`,
                method: 'PATCH',
                body: patch
            }),
            invalidatesTags: (result, error, { id }) => [{ type: 'Report', id }]
        })
    })
});

export const { useGetReportsQuery, useUpdateReportMutation } = reportApiSlice;

const selectReportsResult = reportApiSlice.endpoints.getReports.select();

const selectReportsData = createSelector(
    selectReportsResult,
    reportsResult => reportsResult.data
);

export const {
    selectAll: selectAllReports,
    selectById: selectReportById,
    selectIds: selectReportIds
} = reportsAdapter.getSelectors(state => selectReportsData(state) ?? initialState);
