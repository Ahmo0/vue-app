<template>
  <div class="dashboard">
    <!-- Header -->
    <header class="header">
      <div class="container">
        <div class="header-content">
          <!-- Logo -->
          <div class="logo">
            <div class="logo-icon">TM</div>
            <h1 class="logo-text">Ticket Manager</h1>
          </div>

          <!-- Search Bar -->
          <div class="search-container">
            <Search 
              :size="20" 
              class="search-icon"
            />
            <input
              type="text"
              placeholder="Search tickets..."
              v-model="searchQuery"
              class="search-input"
            />
          </div>

          <!-- Desktop Actions -->
          <div class="desktop-actions">
            <button
              @click="showTicketForm = true"
              class="btn btn-primary"
            >
              <Plus :size="20" />
              New Ticket
            </button>
            
            <button
              @click="showFilters = !showFilters"
              :class="['btn', showFilters ? 'btn-primary' : 'btn-outline']"
            >
              <Filter :size="20" />
              Filters
            </button>

            <button class="btn btn-outline">
              <Bell :size="20" />
            </button>

            <div class="user-info">
              <User :size="20" color="var(--text-secondary)" />
              <div>
                <div class="user-name">{{ authStore.user?.name }}</div>
                <div class="user-role">{{ authStore.user?.role }}</div>
              </div>
            </div>

            <button
              @click="handleLogout"
              class="btn btn-outline"
            >
              <LogOut :size="20" />
              Logout
            </button>
          </div>

          <!-- Mobile Menu Button -->
          <button
            @click="showMobileMenu = !showMobileMenu"
            class="btn btn-outline mobile-menu-btn"
          >
            <X v-if="showMobileMenu" :size="20" />
            <Menu v-else :size="20" />
          </button>
        </div>

        <!-- Mobile Menu -->
        <div v-if="showMobileMenu" class="mobile-menu">
          <div class="mobile-menu-content">
            <button
              @click="showTicketForm = true"
              class="btn btn-primary mobile-btn"
            >
              <Plus :size="20" />
              New Ticket
            </button>
            
            <button
              @click="showFilters = !showFilters"
              :class="['btn', showFilters ? 'btn-primary' : 'btn-outline', 'mobile-btn']"
            >
              <Filter :size="20" />
              Filters
            </button>

            <button
              @click="handleLogout"
              class="btn btn-outline mobile-btn"
            >
              <LogOut :size="20" />
              Logout
            </button>
          </div>
        </div>
      </div>
    </header>

    <!-- Main Content -->
    <main class="main-content">
      <div class="container">
        <!-- Analytics Cards -->
        <AnalyticsCards :analytics="ticketsStore.analytics" />

        <!-- Filters -->
        <div v-if="showFilters" class="filters-container">
          <TicketFilters />
        </div>

        <!-- Ticket List -->
        <div class="card">
          <div class="card-header">
            <h2 class="card-title">
              Tickets ({{ filteredTickets.length }})
            </h2>
          </div>
          <TicketList :tickets="filteredTickets" />
        </div>
      </div>
    </main>

    <!-- Ticket Form Modal -->
    <TicketForm
      v-if="showTicketForm"
      @close="showTicketForm = false"
      @success="showTicketForm = false"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useAuthStore } from '../stores/auth'
import { useTicketsStore } from '../stores/tickets'
import { 
  LogOut, 
  Plus, 
  Filter, 
  Search,
  Bell,
  User,
  Menu,
  X
} from 'lucide-vue-next'
import AnalyticsCards from '../components/dashboard/AnalyticsCards.vue'
import TicketList from '../components/dashboard/TicketList.vue'
import TicketForm from '../components/dashboard/TicketForm.vue'
import TicketFilters from '../components/dashboard/TicketFilters.vue'

const authStore = useAuthStore()
const ticketsStore = useTicketsStore()

const showTicketForm = ref(false)
const showFilters = ref(false)
const showMobileMenu = ref(false)
const searchQuery = ref('')

const filteredTickets = computed(() => {
  return ticketsStore.filteredTickets.filter(ticket =>
    ticket.title.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
    ticket.description.toLowerCase().includes(searchQuery.value.toLowerCase())
  )
})

const handleLogout = () => {
  authStore.logout()
}
</script>

<style scoped>
.dashboard {
  min-height: 100vh;
  background-color: var(--background);
}

.header {
  background-color: var(--surface);
  border-bottom: 1px solid var(--border);
  padding: 16px 0;
  position: sticky;
  top: 0;
  z-index: 100;
}

.header-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.logo {
  display: flex;
  align-items: center;
  gap: 12px;
}

.logo-icon {
  width: 40px;
  height: 40px;
  background: linear-gradient(135deg, var(--primary), var(--secondary));
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: bold;
  font-size: 18px;
}

.logo-text {
  font-size: 24px;
  font-weight: 700;
  color: var(--text-primary);
  margin: 0;
}

.search-container {
  position: relative;
  flex: 1;
  max-width: 400px;
  margin: 0 24px;
}

.search-icon {
  position: absolute;
  left: 12px;
  top: 50%;
  transform: translateY(-50%);
  color: var(--text-secondary);
}

.search-input {
  width: 100%;
  padding: 12px 12px 12px 44px;
  border: 1px solid var(--border);
  border-radius: var(--border-radius);
  font-size: var(--text-base);
  transition: border-color 0.2s ease;
}

.search-input:focus {
  outline: none;
  border-color: var(--primary);
  box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
}

.desktop-actions {
  display: flex;
  align-items: center;
  gap: 12px;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  background-color: var(--background);
  border-radius: 8px;
  border: 1px solid var(--border);
}

.user-name {
  font-size: 14px;
  font-weight: 500;
  color: var(--text-primary);
}

.user-role {
  font-size: 12px;
  color: var(--text-secondary);
}

.mobile-menu-btn {
  display: none;
  padding: 8px;
}

.mobile-menu {
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  background-color: var(--surface);
  border-bottom: 1px solid var(--border);
  padding: 16px;
}

.mobile-menu-content {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.mobile-btn {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 8px;
}

.main-content {
  padding: 32px 0;
}

.filters-container {
  margin-bottom: 32px;
}

@media (max-width: 768px) {
  .desktop-actions {
    display: none;
  }
  
  .mobile-menu-btn {
    display: flex;
  }
  
  .search-container {
    margin: 0 12px;
  }
}
</style>
