<template>
  <div class="sidebar">

    <div class="logout">
      <button @click="logout" class="logout-button"><font-awesome-icon icon="right-from-bracket"
          class="logout-icon"></font-awesome-icon></button>
    </div>

    <div class="logo">
      <router-link to="/dashboard">
        <img src="/images/Logo.jpg" alt="Logo">
      </router-link>
    </div>

    <hr>
    <div class="menu">
      <div class="create-container" ref="dropdown">
        <button class="action-main-btn" @click.stop="toggle">
          <font-awesome-icon icon="circle-plus" />
          <span>Nueva clase</span>
        </button>

        <Transition name="slide-fade">
          <div v-if="open" class="floating-menu">
            <router-link to="/classes/create" @click="open = false">
              <font-awesome-icon icon="chalkboard-teacher" class="mini-icon" />
              Crear Clase
            </router-link>
            <router-link to="/classes/join" @click="open = false">
              <font-awesome-icon icon="users-rectangle" class="mini-icon" />
              Unirse a equipo
            </router-link>
          </div>
        </Transition>
      </div>

      <nav class="nav-links">
        <router-link class="menu-item" to="/dashboard">
          <font-awesome-icon icon="chart-line" class="icon" />
          <span>Actividad</span>
        </router-link>

        <router-link class="menu-item" to="/contacts">
          <font-awesome-icon icon="users" class="icon" />
          <span>Contactos</span>
        </router-link>

        <router-link class="menu-item" to="/teams">
          <font-awesome-icon icon="user-friends" class="icon" />
          <span>Equipos</span>
        </router-link>

        <router-link class="menu-item" to="/users/perfil">
          <font-awesome-icon icon="user" class="icon" />
          <span>Perfil</span>
        </router-link>
      </nav>
    </div>

    <div class="user-section">
      <div class="avatar">{{ authStore.user?.name?.substring(0, 2).toUpperCase() || 'JP' }}</div>
      <div class="user-info">
        <span class="user-name">{{ authStore.user?.name }}</span>
        <span class="user-role">Estudiante / Prof</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useAuthStore } from '@/stores/authStore';
import { ref, onMounted, onBeforeUnmount } from 'vue';
import { useRouter } from 'vue-router';
const router = useRouter();

const authStore = useAuthStore();
const open = ref(false);
const dropdown = ref(null);

const toggle = () => { open.value = !open.value; };

const handleClickOut = (e) => {
  if (dropdown.value && !dropdown.value.contains(e.target)) {
    open.value = false;
  }
};

const logout = async () => {
  await authStore.logout()
  router.push('/login')

}

onMounted(() => { window.addEventListener('click', handleClickOut); });

onBeforeUnmount(() => { window.removeEventListener('click', handleClickOut); });
</script>

<style scoped>
.logout {
  font-size: 25px;
  margin-bottom: 0px;
}

.logout-icon {
  color: red;
}

.logout-button {
  background: none;
  border: none;
}

.sidebar {
  background: #ffffff;
  width: 260px;
  height: 100vh;
  display: flex;
  flex-direction: column;
  border-right: 1px solid #edf2f7;
  position: sticky;
  top: 0;
}

.logo {
  text-align: center;
}

.logo img {
  width: 180px;
  border-radius: 12px;
  transition: transform 0.3s ease;
}

.logo img:hover {
  transform: scale(1.02);
}

.menu {
  flex: 1;
  display: flex;
  flex-direction: column;
}

/*  Botón Crear  */
.create-container {
  position: relative;
  padding: 0 24px 20px 24px;
}

.action-main-btn {
  width: 100%;
  padding: 12px;
  background: #fbbf24;
  color: #1e3a8a;
  border: none;
  border-radius: 12px;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(251, 191, 36, 0.2);
  transition: all 0.2s ease;
}

.action-main-btn:hover {
  background: #f59e0b;
  transform: translateY(-2px);
}

.floating-menu {
  position: absolute;
  top: 55px;
  left: 24px;
  right: 24px;
  background: white;
  border-radius: 12px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  border: 1px solid #e2e8f0;
  z-index: 100;
  overflow: hidden;
  padding: 8px;
}

.floating-menu a {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px;
  text-decoration: none;
  color: #475569;
  font-size: 0.9rem;
  border-radius: 8px;
}

.floating-menu a:hover {
  background: #eff6ff;
  color: #1e3a8a;
}

/* --- Links de navegación --- */
.nav-links {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.menu-item {
  display: flex;
  align-items: center;
  padding: 12px 24px;
  margin: 0 16px;
  border-radius: 10px;
  color: #64748b;
  text-decoration: none;
  font-weight: 500;
  transition: all 0.2s;
}

.menu-item .icon {
  width: 20px;
  margin-right: 12px;
  font-size: 1.1rem;
}

.menu-item:hover {
  background: #f8fafc;
  color: #1e3a8a;
}



/* --- Usuario --- */
.user-section {
  padding: 20px;
  margin: 20px;
  background: #f8fafc;
  border-radius: 16px;
  display: flex;
  align-items: center;
  gap: 12px;
}

.avatar {
  width: 40px;
  height: 40px;
  background: #1e3a8a;
  color: white;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
}

.user-info {
  display: flex;
  flex-direction: column;
}

.user-name {
  font-size: 0.9rem;
  font-weight: 600;
  color: #1e293b;
}

.user-role {
  font-size: 0.75rem;
  color: #94a3b8;
}

/* Transición de Nueva clase */
.slide-fade-enter-active {
  transition: all 0.3s ease-out;
}

.slide-fade-leave-active {
  transition: all 0.2s cubic-bezier(1, 0.5, 0.8, 1);
}

.slide-fade-enter-from,
.slide-fade-leave-to {
  transform: translateY(-10px);
  opacity: 0;
}
</style>