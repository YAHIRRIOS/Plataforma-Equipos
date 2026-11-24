<template>
  <div class="container">
    <MainSidebar></MainSidebar>
    <router-view></router-view>
  </div>

</template>

<script setup>
import MainSidebar from '@/components/MainSidebar.vue';

</script>

<style scoped>
.container {
  display: grid;
  grid-template-columns: 300px 1fr;
  margin-left: 0px;
  
}


</style>