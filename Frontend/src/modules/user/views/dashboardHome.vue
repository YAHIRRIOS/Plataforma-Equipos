<template>
  <div class="dashboard-container">

    <div v-if="loading">Cargando clases...</div>

    <div v-if="error" class="error">{{ error }}</div>

    <!--Muestro clases si es que hay -->
    <div v-else-if="classes.length" class="classes">
      <div v-for="clase in classes" :key="clase._id" class="class-card">
          <router-link ref="/">
            <div class="link">
              <h3>{{ clase.name }}</h3>
              <p v-if="clase.owner"> {{ clase.owner.name }}</p>
              <hr>
              <p>{{ clase.description }}</p>
              <img :src="`${API_URL}${clase.image}`" alt="Imagen de la clase" />
            </div>
        </router-link>
        </div>
    </div>

    <div v-else>No tienes clases registradas.</div>

  </div>
</template>

<script setup>
import { useClassStore } from '@/stores/classStore'
import { onMounted } from 'vue'
import { storeToRefs } from 'pinia'
const API_URL = import.meta.env.VITE_URL_API
const classStore = useClassStore()

// Computed para los estados reactivos de mi store

const { classes, loading, error } = storeToRefs(classStore)
// Traer las clases al montar el componente
onMounted(async () => {
  await classStore.getClasses()
  console.log('Clases cargadas:', classStore.classes)
})
</script>

<style scoped>
a {
  text-decoration: none;
  color: inherit;
}

.dashboard-container {
  padding: 2rem;
}

.classes {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 1rem;
  width: auto;
}

.class-card {

  border-radius: 8px;
  padding: 1rem;
  transition: all 0.6s;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
}

.class-card:hover {
  transform: translateY(-10px) scale(1.05);
  box-shadow: 0 12px 24px rgba(0, 0, 0, 0.2);
}

.class-card img {
  max-width: 50%;
  height: auto;
  margin-top: 0.5rem;
}

.error {
  color: red;
  font-weight: bold;
}
</style>
