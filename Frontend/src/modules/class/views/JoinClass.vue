<template>

    <div v-if="classStore.loading" class="loading-container">
        <div class="loading-spinner">Cargando...</div>
    </div>

    <div class="class-container">
        <div class="form">

            <h2>Coloca el codigo para unirte a una clase!</h2>
            <Form @submit="onSubmit">

                <div class="field">
                    <label for="code">Codigo de la clase</label>
                    <Field id="code" name="code" type="text" class="input"> </Field>
                    <ErrorMessage name="code" class="error"></ErrorMessage>
                </div>
                <button type="submit" class="btn btn-primary"> Unirse </button>

                <div class="cancel">
                    <button @click="cancel">Cancelar</button>
                </div>
            </Form>
        </div>

    </div>
</template>

<script setup>
import { useRouter } from 'vue-router';
import { Form, Field, ErrorMessage } from 'vee-validate'
import { useClassStore } from '@/stores/classStore';
import { useToastStore } from '@/stores/toastStore';
const route = useRouter();

const classStore = useClassStore();
const toastStore = useToastStore();

const cancel = () => {
    route.back()
}
const onSubmit = async (classData) => {

    try {

        await classStore.addStudentToClass(classData)
        console.log('Datos enviados: ', classData)
        toastStore.success('Te has unido a la clase con éxito')
        route.push('/dashboard')

    } catch (e) {

        console.error(e)
        toastStore.error(classStore.error)

    }
}

</script>

<style scoped>
/* Contenedor principal de la vista */
.class-container {
    min-height: 100vh;
    display: flex;
    justify-content: center;
    align-items: flex-start;
    /* Alineado arriba para mejor flujo visual */
    padding-top: 60px;
    background: #f8fafc;
}

/* Tarjeta del formulario */
.form {
    background: white;
    width: 100%;
    max-width: 450px;
    /* Un poco más ancho para que los campos respiren */
    padding: 40px;
    border-radius: 16px;
    /* Bordes más redondeados y modernos */
    box-shadow: 0 4px 20px rgba(0, 40, 80, 0.05);
    /* Sombra sutil con tono azulado */
    border: 1px solid #e2e8f0;
}

h2 {
    color: #1e3a8a;
    /* Azul oscuro para el título */
    font-size: 1.5rem;
    margin-bottom: 24px;
    font-weight: 700;
    text-align: left;
}

/* Campos de entrada */
.field {
    margin-bottom: 20px;
    text-align: left;
}

label {
    display: block;
    font-size: 0.875rem;
    font-weight: 600;
    color: #475569;
    /* Gris azulado */
    margin-bottom: 8px;
}

.input,
input[type="text"] {
    width: 100%;
    padding: 12px 16px;
    border: 2px solid #e2e8f0;
    border-radius: 8px;
    transition: all 0.3s ease;
    font-size: 1rem;
    box-sizing: border-box;
    /* Evita que el padding rompa el ancho */
}


.input:focus {
    outline: none;
    border-color: #3b82f6;
    box-shadow: 0 0 0 4px rgba(59, 130, 246, 0.1);
}


.btn-primary {
    width: 100%;
    background: #fbbf24;
    color: #1e3a8a;
    border: none;
    border-radius: 8px;
    padding: 14px;
    font-weight: 700;
    font-size: 1rem;
    cursor: pointer;
    transition: transform 0.2s, background 0.3s;
    margin-top: 10px;
}

.btn-primary:hover {
    background: #f59e0b;
    transform: translateY(-1px);
}

.btn-primary:active {
    transform: translateY(0);
}

/* Sección Cancelar */
.cancel {
    margin-top: 15px;
    text-align: center;
}

.cancel button {
    background: transparent;
    border: none;
    color: #64748b;
    text-decoration: underline;
    cursor: pointer;
    font-size: 0.9rem;
    transition: color 0.2s;
}

.cancel button:hover {
    color: #1e3a8a;
    /* Cambio a azul al pasar el mouse */
}

/* Radio Buttons modernos */
.field input[type="radio"] {
    accent-color: #1e3a8a;
    /* Azul para los checks */
    margin-right: 5px;
}

/* Errores */
.error {
    font-size: 12px;
    margin-top: 5px;
    color: #ef4444;
    font-weight: 500;
}
</style>