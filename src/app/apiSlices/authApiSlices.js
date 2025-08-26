import { apiSlice } from "../api/apiSlice";
import { logout } from "../../features/auth/authSlice";

export const authApiSlice = apiSlice.injectEndpoints({
    endpoints: builder =>({
        login: builder.mutation({
            query: credentials=>({
                url: '/auth',
                method: 'POST',
                body: {...credentials}
            })
        }),
        sendLogout: builder.mutation({
            query: ()=>({
                url: '/auth/logout',
                method: 'POST'
            }),
            async onQueryStarted(arg,{dispatch,queryFulfilled}){
                try{
                    const {data} = await queryFulfilled;
                    console.log(data)
                    dispatch(logout())
                    dispatch(apiSlice.util.resetApiState())
                } catch (err){
                    console.log(err)
                }
            }
        }),
        refresh: builder.mutation({
            query: ()=>({
                url: '/auth/refresh',
                method: 'POST'
            })
        })
    })
})

export const {
    useLoginMutation,
    useSendLogoutMutation,
    useRefreshMutation
} = authApiSlice


