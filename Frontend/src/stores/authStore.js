import { defineStore } from 'pinia'
import { checkAuth, apiLogout, apiRegister, apiLogin } from '@/api/auth'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null,
    loading: false,
    error: null,
    //Esto ayuda a verificar que la sesion este activa
    checked: false
  }),

  getters: {
    isAuthenticated: (state) => !!state.user,
    userName: (state) => state.user?.name || ''
  },

  actions: {
    async verify() {
      this.loading = true
      this.error = null
      try {
        const res = await checkAuth()
        this.user = res.data.user
      } catch{
        this.user = null
      } finally {
        this.loading = false
        this.checked = true
      }
    },

    async login(email, password) {
      this.loading = true
      this.error = null

      try {
        const res = await apiLogin(email, password)
        //Hago esto para evitar guardar en user el mensaje del front y solo guardar el
        console.log("Esto viene del login",res.data)
        this.user = res.data.user
        //marca el usuario como autenticado
        this.checked = true
      } catch (e) {
        this.user = null
        this.error = e.response?.data?.error || 'Correo o contraseña incorrectos'
        throw e
      } finally {
        this.loading = false
      }
    },

    async register(userData) {
      this.loading = true
      this.error = null

      try {
        await apiRegister(userData)
      } catch (e) {
        this.error = e.response?.data?.error || 'Error al crear la cuenta'
        throw e
      } finally {
        this.loading = false
      }
    },

    async logout() {
      this.loading = true
      try {
        await apiLogout()
        this.user = null
        //cambio autenticado a falso 
        this.checked = false
      } finally {
        this.loading = false
      }
    }
  }
})

