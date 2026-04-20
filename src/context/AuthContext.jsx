import { createContext,useContext, useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";

export const AuthContext=createContext(null);
export function AuthProvider({children}) {
    const navigate=useNavigate();
    const [user,setUser]=useState(null);
    const login = async (email,password)=>{
        const {data}=await api.post('/api/auth/login',{email,password});
        console.log(data);
        localStorage.setItem('accessToken',data.accessToken);

        //fetch profile
        const me=await api.get('/api/users/me');
        setUser(me.data);
        navigate('/');
        
    }
    const register = async(email,password,fullName)=>{
        await api.post('/api/auth/register',{email,password,fullName});
    };

    const logout = () => {
        localStorage.removeItem('accessToken');
        setUser(null);
        window.location.href='/login';
        //navigate('/login');
    }
    return(
        <AuthContext.Provider value={{user,register,login,logout}}>
            {children}
        </AuthContext.Provider>
    )
}
export const useAuth = () => useContext(AuthContext);