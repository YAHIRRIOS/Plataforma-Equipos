import { apiCreateClass, apigetClasses, apiJoinClass } from "@/api/class";
import { defineStore } from "pinia";

export const useClassStore = defineStore('class', {
    state: () => ({
        classes: [],
        error: null,
        loading: false
    }),
    actions: {
        async getClasses() {
            this.error = null
            this.loading = true
            try {
                const res = await apigetClasses()
                console.log("Clases desde getClasses", res)
                this.classes = res.data.ownerClasses
            } catch (e) {
                this.error = e.response?.data?.error || 'Error al cargar las clases'
            } finally {
                this.loading = false
            }
        },
        async createClass(classData) {
            this.error = null
            this.loading = true
            try {
                const res = await apiCreateClass(classData)
                const newClass = res.data.ownerClasses?.[0]
                if (newClass) this.classes.push(newClass)
            } catch (e) {
                this.error = e.response?.data?.error
            } finally {
                this.loading = false
            }
        },

        async addStudentToClass(classData) {
            this.error = null
            this.loading = true
            try {
                const res = await apiJoinClass(classData)

                console.log(res.data.message ?? 'No llego mensaje')

            } catch (e) {
                console.log('Error desde el store:', e)
                this.error = e.response?.data?.message || e.response?.data?.error || 'Error al unirse a la clase'
                throw e
            } finally {
                this.loading = false
            }
        }
    }
})