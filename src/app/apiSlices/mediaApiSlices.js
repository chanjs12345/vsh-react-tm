import { createSelector, createEntityAdapter } from "@reduxjs/toolkit";
import { apiSlice } from "../api/apiSlice";

const mediaAdapter = createEntityAdapter({});

const initialState = mediaAdapter.getInitialState();

export const mediaApiSlice = apiSlice.injectEndpoints({
    endpoints: builder => ({
        getAllGeneralMedia: builder.query({
            query: () => `/media/general`,
            validateStatus: (response, result) => {
                return response.status === 200 && !result.error;
            },
            transformResponse: responseData => {
                // Transform the response data to fit the media adapter
                return mediaAdapter.setAll(initialState, responseData);
            },
            providesTags: (result) =>
                result?.ids
                    ? [{ type: 'Media', id: 'LIST' }, ...result.ids.map(id => ({ type: 'Media', id }))]
                    : [{ type: 'Media', id: 'LIST' }]
        }),
        getAllTicketMedia: builder.query({
            query: () => `/media/ticket`,
            validateStatus: (response, result) => {
                return response.status === 200 && !result.error;
            },
            transformResponse: responseData => {
                // Transform the response data to fit the media adapter
                return mediaAdapter.setAll(initialState, responseData);
            },
            providesTags: (result) =>
                result?.ids
                    ? [{ type: 'Media', id: 'LIST' }, ...result.ids.map(id => ({ type: 'Media', id }))]
                    : [{ type: 'Media', id: 'LIST' }]
        }),
        getAllReportMedia: builder.query({
            query: () => `/media/report`,
            validateStatus: (response, result) => {
                return response.status === 200 && !result.error;
            },
            transformResponse: responseData => {
                // Transform the response data to fit the media adapter
                return mediaAdapter.setAll(initialState, responseData);
            },
            providesTags: (result) =>
                result?.ids
                    ? [{ type: 'Media', id: 'LIST' }, ...result.ids.map(id => ({ type: 'Media', id }))]
                    : [{ type: 'Media', id: 'LIST' }]
        }),
        getTicketMedia: builder.query({
            query: (ticketId) => `/ticket/${ticketId}/media`,
            validateStatus: (response, result) => {
                return response.status === 200 && !result.error;
            },
            transformResponse: responseData => {
                // Transform the response data to fit the media adapter
                return mediaAdapter.setAll(initialState, responseData);
            },
            providesTags: (result) =>
                result?.ids
                    ? [{ type: 'Media', id: 'LIST' }, ...result.ids.map(id => ({ type: 'Media', id }))]
                    : [{ type: 'Media', id: 'LIST' }]
        }),
        getReportMedia: builder.query({
            query: (reportId) => `/report/${reportId}/media`,
            validateStatus: (response, result) => {
                return response.status === 200 && !result.error;
            },
            transformResponse: responseData => {
                // Transform the response data to fit the media adapter
                return mediaAdapter.setAll(initialState, responseData);
            },
            providesTags: (result) =>
                result?.ids
                    ? [{ type: 'Media', id: 'LIST' }, ...result.ids.map(id => ({ type: 'Media', id }))]
                    : [{ type: 'Media', id: 'LIST' }]
        }),
        addMedia: builder.mutation({
            query: (newMedia) => ({
                url: '/media',
                method: 'POST',
                body: newMedia
            }),
            invalidatesTags: [{ type: 'Media', id: 'LIST' }]
        }),
        deleteMedia: builder.mutation({
            query: (id) => ({
                url: `/media/${id}`,
                method: 'DELETE'
            }),
            invalidatesTags: [{ type: 'Media', id: 'LIST' }]
        }),
        deleteReportMedia: builder.mutation({
            query: (id) => ({
                url: `/media/report/${id}`,
                method: 'DELETE'
            }),
            invalidatesTags: [{ type: 'Media', id: 'LIST' }]
        })
    })
});

export const { useGetAllGeneralMediaQuery, useGetTicketMediaQuery, useGetReportMediaQuery, useAddMediaMutation, useDeleteMediaMutation , useDeleteReportMediaMutation, useGetAllTicketMediaQuery, useGetAllReportMediaQuery } = mediaApiSlice;

// Selector for media
const selectMediaResult = mediaApiSlice.endpoints.getTicketMedia.select();

const selectMediaData = createSelector(
    selectMediaResult,
    mediaResult => mediaResult.data
);

export const {
    selectAll: selectAllMedia,
    selectById: selectMediaById,
    selectIds: selectMediaIds
} = mediaAdapter.getSelectors(state => selectMediaData(state) ?? initialState);
