<template>
    <div class="class-container">
        <div class="form">
            <h2>Reestablecer contraseña</h2>
            <Form :validation-schema="schemaResetPassword" @submit="obSubmit">
                <div class="field">
                    <label for="code">Escribe el codigo de verificacion</label>
                    <Field value="" id="code" type="text" inputmode="numeric" maxlength="6" name="code" class="input"></Field>
                    <ErrorMessage name="code" class="error"></ErrorMessage>
                </div>
                <div class="field">
                    <label for="newPassword">Escribe tu nueva contraseña</label>
                    <Field value="" id="newPassword" type="password" autocomplete="new-password" name="newPassword" class="input"></Field>
                    <ErrorMessage name="newPassword" class="error"></ErrorMessage>
                </div>

                <button type="submit" class="btn btn-primary" :disabled="userStore.loading">{{ userStore.loading ? 'Validando..' : 'Reestablecer Contraseña'}}</button>
            </Form>
        
        </div>

    </div>
</template>

<script setup>
import {Form, Field, ErrorMessage} from 'vee-validate'
import { schemaResetPassword } from '@/modules/auth/schemas/validationSchema';
import { useuserStore } from '@/stores/userStore';
import { useToastStore } from '@/stores/toastStore';
import router from '@/router';

const userStore = useuserStore();
const toastStore = useToastStore();

const obSubmit = async (values) =>{
    const { code, newPassword } = values
    try{

      await userStore.updatePassword(code,newPassword)
      toastStore.info('Contraseña actualizada correctamente')
      router.replace('/login')
    }catch{
      toastStore.error('Error al reestablecer la contraseña')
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
  padding-top: 60px;
  background: #f8fafc;
}
/* Tarjeta del formulario */
.form {
  background: white;
  width: 100%;
  max-width: 450px; 
  padding: 40px;
  border-radius: 16px; 
  box-shadow: 0 4px 20px rgba(0, 40, 80, 0.05); 
  border: 1px solid #e2e8f0;
}

h2 {
  color: #1e3a8a; 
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
  margin-bottom: 8px;
}

.input, 
input[type="text"],
input[type="password"] {
  width: 100%;
  padding: 12px 16px;
  border: 2px solid #e2e8f0;
  border-radius: 8px;
  transition: all 0.3s ease;
  font-size: 1rem;
  box-sizing: border-box; 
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
}

/* Errores */
.error {
  font-size: 12px;
  margin-top: 5px;
  color: #ef4444;
  font-weight: 500;
}

/*Estilo back */
.back {
  text-align: right;
  font-size: 12px;
  margin-bottom: 5px;
}

.back a {
  color: #3b82f6;
  text-decoration: none;
}

</style>