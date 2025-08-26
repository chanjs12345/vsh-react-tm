import { useSelector } from "react-redux";
import { selectCurrentToken } from "./authSlice";
import {jwtDecode} from 'jwt-decode'

const useAuth = () =>{
    const token = useSelector(selectCurrentToken);

    let isAdmin, isSales, isInstaller, isTechnician, isSalesAdmin, isEditor = false

    if (token){
        const decoded = jwtDecode(token);

        const {username, role , id, additional_role} = decoded.UserInfo

        const userId = id;

        if(additional_role === 'editor'){
            isEditor = true;
        }

        if (role === 'admin') {
            isAdmin = true;
        } else if (role === 'sales') {
            isSales = true;
        } else if (role === 'technician') {
            isTechnician = true;
        } else if (role === 'installer') {
            isInstaller = true;
        } else if (role === 'sales admin') {
            isSalesAdmin = true;
        }

        return {username, role, userId, isAdmin, isSales, isTechnician, isInstaller, isSalesAdmin, isEditor}  
    }

     return {username: '', role: '', userId:null, isAdmin, isSales, isTechnician, isInstaller, isSalesAdmin, isEditor}       
}

export default useAuth