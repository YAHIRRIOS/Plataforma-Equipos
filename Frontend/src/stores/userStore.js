import { defineStore } from 'pinia'
import { updateUser, passwordRecoveryMessage, passwordReset } from '../api/user.js'
import { useAuthStore } from './authStore'

export const useuserStore = defineStore('user', {
  state: () => ({
    error: null,
    loading: false
  }),

  actions: {
    async updateUser(userData) {
      this.error = null
      this.loading = true

      try {
        const res = await updateUser(userData)

        console.log('Usuario actualizado:', res)

        const authStore = useAuthStore()
        authStore.user = res.data.user

        return res.data.user

      } catch (e) {
        this.error =
          e.response?.data?.error ||
          'Error al actualizar los datos'

        throw e

      } finally {
        this.loading = false
      }
    },
    async sendRecoveryMessage(email) {
      this.error = null
      this.loading = true

      try {
        const res = await passwordRecoveryMessage(email)

        console.log('Código enviado:', res)

        return res

      } catch (e) {
        this.error = e.response?.data?.error || 'Error al enviar el código'

        console.error('Error enviando código:', e)

        throw e

      } finally {
        this.loading = false
      }
    },
    async updatePassword(code, newPassword){
      this.error = null
      this.loading = true

      try{
        const res = await passwordReset(code, newPassword);
        return res

      }catch(e){
      this.error = e.response?.data?.error || 'Error al enviar el codigo'
      
      throw e
      }finally{
        this.loading = false
      }
    }
  }
})
