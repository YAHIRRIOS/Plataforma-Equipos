<template>
  <div class="main-layout">
    <MainSidebar></MainSidebar>
    <div class="main-content">
      <router-view></router-view>
    </div>
  </div>
</template>

<script setup>
import MainSidebar from '@/components/MainSidebar.vue';
</script>

<style scoped>
.main-layout {
  display: grid;
  grid-template-columns: 260px 1fr; /* sidebar un poco más delgada */
  height: 100vh;
  background: #f6f7f9;
  font-family: 'Inter', sans-serif;
}

.main-content {
  flex: 1;
  padding: 30px 40px;
  overflow-y: auto;
  background: #f6f7f9;
}

/* Sidebar minimalista */
.main-layout ::v-deep(.sidebar) {
  background: #0d3b66; /* azul profundo */
  color: #fff;
  display: flex;
  flex-direction: column;
  padding: 20px;
  gap: 20px;
}

.main-layout ::v-deep(.sidebar a) {
  color: #fff;
  text-decoration: none;
  padding: 10px 15px;
  border-radius: 8px;
  transition: background 0.2s;
}

.main-layout ::v-deep(.sidebar a:hover) {
  background: rgba(240, 180, 41, 0.2); /* amarillo suave al hover */
  color: #0d3b66;
}

</style>