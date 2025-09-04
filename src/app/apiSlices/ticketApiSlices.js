import { createSelector, createEntityAdapter } from "@reduxjs/toolkit";
import { apiSlice } from "../api/apiSlice";

const ticketsAdapter = createEntityAdapter({});

const initialState = ticketsAdapter.getInitialState({
  meta: null, // pagination/meta info
});

export const ticketApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getTickets: builder.query({
      query: (params) => ({
        url: "/tickets",
        params, // supports { page, limit, sort, search, etc. }
      }),
      transformResponse: (responseData) => {
        // responseData = { success, meta, data }
        return {
          ...ticketsAdapter.setAll(initialState, responseData.data),
          meta: responseData.meta,
        };
      },
      providesTags: (result) =>
        result?.ids
          ? [
              { type: "Ticket", id: "LIST" },
              ...result.ids.map((id) => ({ type: "Ticket", id })),
            ]
          : [{ type: "Ticket", id: "LIST" }],
    }),
    createTicket: builder.mutation({
      query:(newTicket)=>({
        url:`/tickets`,
        method:'POST',
        body: newTicket,
        headers: {
          "Content-Type": 'application/json'
        }  
      }),
      invalidatesTags: [{ type: "Ticket", id: "LIST" }]
    })
  }),
});

export const { useGetTicketsQuery, useCreateTicketMutation } = ticketApiSlice;

// --- Selectors ---

const selectTicketsResult = ticketApiSlice.endpoints.getTickets.select();

const selectTicketsData = createSelector(
  selectTicketsResult,
  (ticketsResult) => ticketsResult.data ?? initialState
);

export const {
  selectAll: selectAllTickets,
  selectById: selectTicketById,
  selectIds: selectTicketIds,
} = ticketsAdapter.getSelectors((state) => selectTicketsData(state));

export const selectTicketsMeta = createSelector(
  selectTicketsResult,
  (ticketsResult) => ticketsResult.data?.meta ?? null
);