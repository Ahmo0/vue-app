<template>
  <div id="app">
    <router-view />
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useAuthStore } from './stores/auth'
import { useTicketsStore } from './stores/tickets'

const authStore = useAuthStore()
const ticketsStore = useTicketsStore()

onMounted(() => {
  authStore.checkAuth()
  ticketsStore.loadTickets()
})
</script>

<style>
#app {
  min-height: 100vh;
}
</style>
