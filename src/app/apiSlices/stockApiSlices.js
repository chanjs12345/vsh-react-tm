import { createSelector, createEntityAdapter } from "@reduxjs/toolkit";
import { apiSlice } from "../api/apiSlice";

const inquiryAdapter = createEntityAdapter({})

const initialState = inquiryAdapter.getInitialState()

export const inquiryApiSlice = apiSlice.injectEndpoints({
    endpoints: builder => ({
        getInquiry: builder.query({
            query: ()=>`/stock`,
            validateStatus: (response, result) =>{
                console.log(result);
                return response.status === 200 && !result.error
            },
            transformResponse: (responseData)=>{
                console.log("Raw API response:", responseData); // Debugging
                const newData = inquiryAdapter.setAll(initialState, responseData);

                console.log(`initial API:`, newData)
                return newData
            },
            providesTags: (result) =>
                result?.ids
                    ? [{type: `Inquiry`, id: `LIST`}, ...result.ids.map(id =>({type: `Inquiry`, id }))] : 
                    [{ type: 'Inquiry', id: 'LIST' }]
        }),
        addInquiry: builder.mutation({
            query: ({ body, token }) => ({
                url: `/stock`,
                method: 'POST',
                body,
                headers: {
                    'Authorization': `Bearer ${token}`, 
                },
            }),
            invalidatesTags: [{ type: 'Inquiry', id: 'LIST' }],
        }),
        editInquiry: builder.mutation({
            query: ({ body, token, id}) => ({
                url: `/stock/${id}`,
                method: 'PATCH',
                body,
                headers: {
                    'Authorization': `Bearer ${token}`, 
                },
            }),
            invalidatesTags: [{ type: 'Inquiry', id: 'LIST' }],
        }),
        deleteInquiry: builder.mutation({
            query: ({ body, token, id}) => ({
                url: `/stock/${id}`,
                method: 'DELETE',
                body,
                headers: {
                    'Authorization': `Bearer ${token}`, 
                },
            }),
            invalidatesTags: [{ type: 'Inquiry', id: 'LIST' }],
        }),
    })
})

export const {useGetInquiryQuery, useAddInquiryMutation, useEditInquiryMutation, useDeleteInquiryMutation} =  inquiryApiSlice;

const selectInquiryResult = inquiryApiSlice.endpoints.getInquiry.select()

const selectInquiryData = createSelector(
    selectInquiryResult,
    inquiryResult => inquiryResult.data
);

export const {
    selectAll: selectAllInquiry,
    selectById: selectInquiryById,
    selectIds: selectInquiryIds
} = inquiryAdapter.getSelectors(state => selectInquiryData(state) ?? initialState);
