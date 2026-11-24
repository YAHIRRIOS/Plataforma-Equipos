import { defineStore } from "pinia";
import { useToast } from "vue-toastification";

export const useToastStore = defineStore('toast', {

    state: () => ({
        toastStatus: null,
        message: ''
    }),

    actions: {

        success(message) {
            const toast = useToast();
            toast.clear();
            toast.success(message);
            this.message = message;
        },

        error(message) {
            const toast = useToast();
            toast.clear();
            toast.error(message);
            this.message = message;
        },

        warning(message) {
            const toast = useToast();
            toast.clear();
            toast.warning(message);
            this.message = message;
        },

        info(message) {
            const toast = useToast();
            toast.clear();
            toast.info(message);
            this.message = message;
        }

    },

});
