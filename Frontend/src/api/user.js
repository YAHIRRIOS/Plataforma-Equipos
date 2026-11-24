import { api } from "./api";

export const updateUser = async (user) =>{
        return await api.post('/users/update', user)
}

export const passwordRecoveryMessage = async (email) =>{
        return await api.post('/users/password-recovery', email)
}

export const passwordReset = async (code, newPassword) =>{
        return await api.post('/users/password-reset', {code, newPassword})
}

export default api;
