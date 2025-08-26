import { createSelector, createEntityAdapter } from "@reduxjs/toolkit";
import { apiSlice } from "../api/apiSlice";

const ticketsAdapter = createEntityAdapter({});
const ticketLogsAdapter = createEntityAdapter({});

const initialState = ticketsAdapter.getInitialState();
const logsInitialState = ticketLogsAdapter.getInitialState();

export const ticketApiSlice = apiSlice.injectEndpoints({
    endpoints: builder => ({
        getTickets: builder.query({
            query: () => '/ticket',
            validateStatus: (response, result) => {
                console.log(result);
                return response.status === 200 && !result.error;
            },
            transformResponse: responseData => {
                return ticketsAdapter.setAll(initialState, responseData);
            },
            providesTags: (result) => 
                result?.ids
                    ? [{ type: 'Ticket', id: 'LIST' }, ...result.ids.map(id => ({ type: 'Ticket', id }))]
                    : [{ type: 'Ticket', id: 'LIST' }]
        }),
        getTicketLogs: builder.query({
            query: (ticketId) => `/ticket/${ticketId}/logs`,
            validateStatus: (response, result) => {
                console.log(result);
                return response.status === 200 && !result.error;
            },
            transformResponse: responseData => {
                // Directly return the response data without using an adapter
                return responseData;
            },
            providesTags: (result, error, ticketId) => 
                result
                    ? [{ type: 'TicketLog', id: ticketId }]
                    : [{ type: 'TicketLog', id: ticketId }]
        }),
        updateTicket: builder.mutation({
            query: ({ id, ...patch }) => ({
                url: `/ticket/${id}`,
                method: 'PATCH',
                body: patch
            }),
            invalidatesTags: (result, error, { id }) => [{ type: 'Ticket', id }]
        }),
        
    })
});

export const { useGetTicketsQuery, useGetTicketLogsQuery, useUpdateTicketMutation } = ticketApiSlice;

const selectTicketsResult = ticketApiSlice.endpoints.getTickets.select();
const selectTicketLogsResult = ticketApiSlice.endpoints.getTicketLogs.select();

const selectTicketsData = createSelector(
    selectTicketsResult,
    ticketsResult => ticketsResult.data
);

const selectTicketLogsData = createSelector(
    selectTicketLogsResult,
    ticketLogsResult => ticketLogsResult.data
);

export const {
    selectAll: selectAllTickets,
    selectById: selectTicketById,
    selectIds: selectTicketIds
} = ticketsAdapter.getSelectors(state => selectTicketsData(state) ?? initialState);

export const {
    selectAll: selectAllTicketLogs,
    selectById: selectTicketLogById,
    selectIds: selectTicketLogIds
} = ticketLogsAdapter.getSelectors(state => selectTicketLogsData(state) ?? logsInitialState);
