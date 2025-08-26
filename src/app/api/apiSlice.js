import {createApi, fetchBaseQuery} from '@reduxjs/toolkit/query/react';
//fbq here is a tool in redux that make the base for every request.
//create api is basically create API and point where to send
// import { useNavigate } from 'react-router-dom';
import {setCredentials, logout } from '../../features/auth/authSlice';
import { toast } from 'react-toastify';

const requestUrl = 'http://192.168.1.69:2025' //for testing

export const baseQuery = fetchBaseQuery({ 
    baseUrl: requestUrl ? requestUrl : `${window.location.protocol}//${window.location.host}`,
    credentials: 'include',
    prepareHeaders: (headers, { getState }) => {
        // Get the token from localStorage or Redux state
        const token = getState().auth.token;
        //console.log(token)
        // Or if using Redux: const token = ;

        if (token) {
            headers.set('Authorization', `Bearer ${token}`);
        }
        return headers;
    }
})

let isLoggingOut = false; // global flag

const baseQueryWithReauth = async (args, api, extraOptions) => {
    let result = await baseQuery(args, api, extraOptions);

    // Case 1: Invalid or malformed token (usually not refreshable)
    if (
        result.error &&
        result.error.status === 401 &&
        result.error.data?.message === 'Missing or malform in VerifyJWT'
    ) {
        if (!isLoggingOut) {
            isLoggingOut = true;
            api.dispatch(logout());
            toast.error("Authentication is missing or invalid. Please log in.", { autoClose: 2000, onClose: () => {
                console.log('Redirecting to login page...');
                window.location.href = '/';
            }});
        }
    }

    // Case 2: Refreshable token (access token expired)
    else if (
        result.error &&
        result.error.status === 401 &&
        result.error.data?.message === 'Forbidden in verify JWT'
    ) {
        console.log("401 detected, attempting token refresh...");

        const refreshResult = await baseQuery(
            { url: '/auth/refresh', method: 'GET' },
            api,
            extraOptions
        );

        if (refreshResult.data?.accessToken) {
            const newToken = refreshResult.data.accessToken;
            api.dispatch(setCredentials({ accessToken: newToken }));
            console.log("Token refreshed, retrying original request...");
            result = await baseQuery(args, api, extraOptions);
        } else if (!isLoggingOut) {
            isLoggingOut = true;
            api.dispatch(logout());
            toast.error("Session Expired, please login", { autoClose: 2000, onClose: () => {
                console.log('Redirecting to login page...');
                window.location.href = '/';
            }});
        }
    }

    // Case 3: Invalid token structure (403)
    else if (
        result.error &&
        result.error.status === 403 &&
        result.error.data?.message === 'Invalid token structure'
    ) {
        if (!isLoggingOut) {
            isLoggingOut = true;
            api.dispatch(logout());
            toast.error("Session Expired, please login", {autoClose: 2000, onClose: () => {
                console.log('Redirecting to login page...');
                window.location.href = '/';
            }});
        }
    }

    return result;
};


/*const baseQueryWithReauth = async (args, api, extraOptions) => {
    const result = await baseQuery(args, api, extraOptions);
  
    if (result.error && result.error.status === 401) {
      
      // Flash error message (for example, with Redux or another state management)
      //api.dispatch(sendLogout()); // Clear user session
      //console.log("Session Expired, please login"); // Display your flash message here
      await api.dispatch(logout());

      // Remove cookies or handle clearing auth tokens manually if needed
      // If using cookies, you may need to explicitly remove the cookie here

      // Delay the redirect to ensure logout is processed
      setTimeout(() => {
          toast.error("Session Expired, please login");
          window.location.href = '/'; // Redirect to login page
      }, 5000); // Adjust the timeout duration as needed
    }
  
    return result;
  };*/


export const apiSlice = createApi({
    baseQuery: baseQueryWithReauth,
    tagTypes: ['Ticket', 'User', 'Info','Report'],
    endpoints: builder => ({})
});

