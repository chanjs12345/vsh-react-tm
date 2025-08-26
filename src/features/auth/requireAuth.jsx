import { useSelector } from "react-redux";
import { selectCurrentToken } from "./authSlice";
import { Outlet, Navigate } from "react-router-dom";

export const RequireAuth = () => {
    const token = useSelector(selectCurrentToken);

    return token ? <Outlet /> : <Navigate to="/login" />;
};
