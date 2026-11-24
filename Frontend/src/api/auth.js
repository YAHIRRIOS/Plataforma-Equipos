import { api } from "./api";


export const apiLogin = async (email, password) => {
    const response = await api.post("/auth", { email, password });
    return response;
};


export const apiRegister = async (userData)=>{
    return await api.post("/users", userData)
}

export const apiLogout = async ()=>{
    return await api.delete("/auth")
}


export const checkAuth = async () =>{
    return await api.get("/users/me")
}

export default api;