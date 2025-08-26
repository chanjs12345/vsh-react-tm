import { createSelector, createEntityAdapter } from "@reduxjs/toolkit";
import { apiSlice } from "../api/apiSlice";

const infosAdapter = createEntityAdapter({})

const initialState = infosAdapter.getInitialState()

export const infoApiSlice = apiSlice.injectEndpoints({
    endpoints: builder => ({
        getInfos: builder.query({
            query: ()=>`/info`,
            validateStatus: (response, result) =>{
                console.log(result);
                return response.status === 200 && !result.error
            },
            transformResponse: (responseData)=>{
                // console.log("Raw user API response:", responseData); // Debugging
                const newData = infosAdapter.setAll(initialState, responseData);

                // console.log(`Adapted user API:`, newData)
                return newData
            },
            providesTags: (result) =>
                result?.ids
                    ? [{type: `Info`, id: `LIST`}, ...result.ids.map(id =>({type: `Info`, id }))] : 
                    [{ type: 'Info', id: 'LIST' }]
        }),
        getDownloadable: builder.query({
            query: ()=>`/info/downloadable`,
            validateStatus: (response, result) =>{
                console.log(result);
                return response.status === 200 && !result.error
            },
            transformResponse: (responseData)=>{
                console.log("Raw API response:", responseData); // Debugging
                const newData = infosAdapter.setAll(initialState, responseData);

                console.log(`initial API:`, newData)
                return newData
            },
            providesTags: (result) =>
                result?.ids
                    ? [{type: `Info`, id: `LIST`}, ...result.ids.map(id =>({type: `Info`, id }))] : 
                    [{ type: 'Info', id: 'LIST' }]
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
        AddDownloadable: builder.mutation({
            query: ({ body, token }) => ({
                url: `/info/downloadable`,
                method: 'POST',
                body,
                headers: {
                    'Authorization': `Bearer ${token}`, 
                },
            }),
            invalidatesTags: [{ type: 'Info', id: 'LIST' }],
        }),
        editInfo: builder.mutation({
            query: ({ body, token, id}) => ({
                url: `/info/${id}`,
                method: 'PATCH',
                body,
                headers: {
                    'Authorization': `Bearer ${token}`, 
                },
            }),
            invalidatesTags: [{ type: 'Info', id: 'LIST' }],
        }),
        deleteInfo: builder.mutation({
            query: ({ body, token, id}) => ({
                url: `/info/${id}`,
                method: 'DELETE',
                body,
                headers: {
                    'Authorization': `Bearer ${token}`, 
                },
            }),
            invalidatesTags: [{ type: 'Info', id: 'LIST' }],
        }),
        deleteDownloadable: builder.mutation({
            query: ({token, id}) => ({
                url: `/info/downloadable/${id}`,
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${token}`, 
                },
            }),
            invalidatesTags: [{ type: 'Info', id: 'LIST' }],
        }),
    })
})

export const {useGetInfosQuery, useAddInfoMutation, useEditInfoMutation, useDeleteInfoMutation, useAddDownloadableMutation, useGetDownloadableQuery, useDeleteDownloadableMutation} =  infoApiSlice;

const selectInfosResult = infoApiSlice.endpoints.getInfos.select()

const selectInfosData = createSelector(
    selectInfosResult,
    infosResult => infosResult.data
);

export const {
    selectAll: selectAllInfos,
    selectById: selectInfoById,
    selectIds: selectInfoIds
} = infosAdapter.getSelectors(state => selectInfosData(state) ?? initialState);
