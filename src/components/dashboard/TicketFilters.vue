<template>
  <div class="card">
    <div class="filters-header">
      <h3 class="filters-title">
        <Filter :size="20" />
        Filters
      </h3>
      <button
        v-if="hasActiveFilters"
        @click="clearFilters"
        class="btn btn-outline clear-btn"
      >
        <X :size="14" />
        Clear All
      </button>
    </div>

    <div class="filters-grid">
      <div class="form-group">
        <label class="form-label">Status</label>
        <select
          v-model="filters.status"
          @change="updateFilters"
          class="form-input"
        >
          <option value="">All Statuses</option>
          <option value="open">Open</option>
          <option value="in-progress">In Progress</option>
          <option value="resolved">Resolved</option>
          <option value="closed">Closedd</option>
        </select>
      </div>

      <div class="form-group">
        <label class="form-label">Priority</label>
        <select
          v-model="filters.priority"
          @change="updateFilters"
          class="form-input"
        >
          <option value="">All Priorities</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </div>

      <div class="form-group">
        <label class="form-label">Assignee</label>
        <select
          v-model="filters.assignee"
          @change="updateFilters"
          class="form-input"
        >
          <option value="">All Assignees</option>
          <option value="Huzzy Boy">Huzzy Boy</option>
          <option value="Ahmo Hamza">Ahmo Hamza</option>
          <option value="Mike Johnson">Mike Johnson</option>
          <option value="Khaleel Wilson">Khaleel Wilson</option>
          <option value="Unassigned">Unassigned</option>
        </select>
      </div>
    </div>

    <div v-if="hasActiveFilters" class="active-filters">
      <div class="active-filters-label">Active Filters:</div>
      <div class="filter-tags">
        <span
          v-if="filters.status"
          class="filter-tag status"
        >
          Status: {{ filters.status }}
          <button @click="clearFilter('status')" class="filter-remove">
            <X :size="12" />
          </button>
        </span>
        
        <span
          v-if="filters.priority"
          class="filter-tag priority"
        >
          Priority: {{ filters.priority }}
          <button @click="clearFilter('priority')" class="filter-remove">
            <X :size="12" />
          </button>
        </span>
        
        <span
          v-if="filters.assignee"
          class="filter-tag assignee"
        >
          Assignee: {{ filters.assignee }}
          <button @click="clearFilter('assignee')" class="filter-remove">
            <X :size="12" />
          </button>
        </span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, reactive } from 'vue'
import { useTicketsStore } from '../../stores/tickets'
import { Filter, X } from 'lucide-vue-next'

const ticketsStore = useTicketsStore()

const filters = reactive({
  status: '',
  priority: '',
  assignee: ''
})

const hasActiveFilters = computed(() => {
  return Object.values(filters).some(value => value !== '')
})

const updateFilters = () => {
  ticketsStore.setFilters(filters)
}

const clearFilter = (key: keyof typeof filters) => {
  filters[key] = ''
  updateFilters()
}

const clearFilters = () => {
  filters.status = ''
  filters.priority = ''
  filters.assignee = ''
  updateFilters()
}
</script>

<style scoped>
.filters-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.filters-title {
  font-size: 18px;
  font-weight: 600;
  color: var(--text-primary);
  margin: 0;
  display: flex;
  align-items: center;
  gap: 8px;
}

.clear-btn {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 12px;
  padding: 4px 8px;
}

.filters-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
}

.form-group {
  margin-bottom: 0;
}

.form-label {
  font-size: 14px;
  margin-bottom: 8px;
}

.form-input {
  font-size: 14px;
}

.active-filters {
  margin-top: 16px;
  padding: 12px;
  background-color: var(--background);
  border-radius: 8px;
  border: 1px solid var(--border);
}

.active-filters-label {
  font-size: 12px;
  color: var(--text-secondary);
  margin-bottom: 8px;
  font-weight: 500;
}

.filter-tags {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.filter-tag {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
  color: white;
}

.filter-tag.status {
  background-color: var(--primary);
}

.filter-tag.priority {
  background-color: var(--secondary);
}

.filter-tag.assignee {
  background-color: var(--success);
}

.filter-remove {
  background: none;
  border: none;
  cursor: pointer;
  color: white;
  padding: 0;
  margin-left: 4px;
}
</style>
