<template>
  <div class="login-wrapper">
    <div class="login-card">

      <div class="logo">
        <img src="../../../../public//images/Logo.jpg" alt="Logo">
      </div>

      <h2 class="title">Crear cuenta</h2>
      <p class="subtitle">Empieza a trabajar!</p>

      <Form :validation-schema="schemaRegister" @submit="onSubmit">

        <div class="field">
          <label for="name">Nombre o alias</label>
          <Field id="name" name="name" type="text" placeholder="Ej.Angel"  class="input"/>
          <ErrorMessage name="name" class="error" />
        </div>

        <div class="field">
          <label for="email">Correo</label>
          <Field autocomplete="current-email" id="email"  name="email" type="email" placeholder="micorreo@hotmail.com" class="input"/>
          <ErrorMessage name="email" class="error" />
        </div>

        <div class="field">
          <label for="password">Contraseña</label>
          <Field autocomplete="current-password" id="password" name="password" type="password" placeholder="" class="input"/>
          <ErrorMessage name="password" class="error" />
        </div>
        <button type="submit" class="btn-primary">Registrarse</button>

        <div class="signup">
          Ya tienes cuenta?
          <router-link to="/login">Inicia sesion</router-link>
        </div>

      </Form>

    </div>
  </div>
</template>


<script setup>
import { useAuthStore } from '@/stores/authStore';
import { schemaRegister } from '../schemas/validationSchema';
import { Form, Field, ErrorMessage } from 'vee-validate';
import router from '@/router';
import {useToastStore} from '@/stores/toastStore' 


const toastStore = useToastStore();
const authStore = useAuthStore();


const onSubmit = async (values) => {
    console.log('Datos enviados: ', values)
    try {
        await authStore.register(values)
        router.replace('/login')
        toastStore.success('Usuario registrado con exito')

    } catch (e) {

        console.log('Error al enviar el formulario', e)
        toastStore.error(authStore.error)
    }
}

</script>

<style scoped>


.logo img{
  width: 200px;
  border-radius: 20%;
}
.login-wrapper {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: #f6f7f9;
}

.login-card {
  background: white;
  width: 360px;
  padding: 32px 28px;
  border-radius: 10px;
  box-shadow: 0 10px 25px rgba(0,0,0,0.05);
  text-align: center;
}

.logo {
  font-weight: 700;
  font-size: 28px;
  color: #f0b429;
  margin-bottom: 8px;
}

.title {
  margin: 10px 0 5px;
  font-size: 26px;
}

.subtitle {
  font-size: 13px;
  font-style: italic;
  color: #666;
  margin-bottom: 20px;
}

.field {
  text-align: left;
  margin-bottom: 14px;
}

.field label {
  font-size: 15px;
  font-weight: 500;
  display: block;
  margin-bottom: 6px;
}

.input {
  width: 100%;
  padding: 10px 12px;
  border-radius: 6px;
  border: 1px solid #ddd;
  font-size: 14px;
}

.input:focus {
  outline: none;
  border-color: #3b82f6;
  box-shadow: 0 0 0 1px #3b82f6;
}

.forgot {
  text-align: right;
  font-size: 12px;
  margin-bottom: 16px;
}

.forgot a {
  color: #3b82f6;
  text-decoration: none;
}

.btn-primary {
  width: 100%;
  background: #f0b429;
  border: none;
  border-radius: 6px;
  padding: 11px;
  font-weight: 600;
  cursor: pointer;
}

.btn-primary:hover {
  background: #e0a91f;
}

.signup {
  text-align: center;
  font-size: 12px;
  margin-top: 18px;
  color: #666;
}

.signup a {
  color: #3b82f6;
  text-decoration: none;
  font-weight: 500;
}

.error {
  font-size: 13px;
  color: #dc2626;
}
</style>