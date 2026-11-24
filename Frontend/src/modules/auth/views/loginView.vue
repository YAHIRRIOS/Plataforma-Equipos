<template>
  <div class="login-wrapper">
    <div class="login-card">
      <div class="logo">
        <img src="../../../../public/images/Logo.jpg" alt="Logo">
      </div>

      <h2 class="title">Bienvenido</h2>
      <p class="subtitle">Tu mejor opcion para trabajo colaborativo</p>

      <Form :validation-schema="schemaAuth" @submit="onSubmit">
        <div class="field">
          <label for="email">Correo</label>
          <Field autocomplete="current-email" v-model="email" id="email" name="email" type="email" placeholder="" class="input"
          />
          <ErrorMessage name="email" class="error" />
        </div>

        <div class="field">
          <label for="password">Contraseña</label>
          <Field autocomplete="current-password" v-model="password" id="password" name="password" type="password" class="input"
          />
          <ErrorMessage name="password" class="error" />
        </div>

        <div class="forgot">
          <a href="/sendCode">Olvidaste tu contraseña?</a>
        </div>

        <button type="submit" class="btn-primary">Continue</button>

        <div class="signup">
          No tienes cuenta?
          <router-link to="/register">Registrarse</router-link>
        </div>

      </Form>

    </div>
  </div>
</template>



<script setup>
import { Form, Field, ErrorMessage } from 'vee-validate'
import { schemaAuth } from '../schemas/validationSchema'
import { useAuthStore } from '@/stores/authStore'
import { ref } from 'vue'
import router from '@/router'
import { useToastStore } from '@/stores/toastStore'

const toastStore = useToastStore()
const password = ref('')
const email = ref('')
const authStore = useAuthStore()


// Función para manejar el submit del formulario
const onSubmit = async () => {
  console.log('Datos del formulario:', email.value, password.value);
  try {
    //primero logeo y luego redirijo a la vista principal
    await authStore.login(email.value, password.value)
    router.replace('/dashboard')
    toastStore.success('Bienvenido!')
  } catch (e) {
      console.log('Error al enviar el formulario', e);
      toastStore.error('Correo o contraseña incorrectos')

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
