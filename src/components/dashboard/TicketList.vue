<template>
  <div>
    <div v-if="tickets.length === 0" class="empty-state">
      <div class="empty-icon">
        <Clock :size="32" color="var(--text-secondary)" />
      </div>
      <h3 class="empty-title">No tickets found</h3>
      <p>Try adjusting your filters or create a new ticket to get started.</p>
    </div>

    <table v-else class="table">
      <thead>
        <tr>
          <th>Ticket</th>
          <th>Status</th>
          <th>Priority</th>
          <th>Assignee</th>
          <th>Created</th>
          <th>Due Date</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="ticket in tickets" :key="ticket.id" class="table-row">
          <td>
            <div class="ticket-info">
              <div class="ticket-title">{{ ticket.title }}</div>
              <div class="ticket-description">{{ ticket.description }}</div>
              <div v-if="ticket.tags.length > 0" class="ticket-tags">
                <span 
                  v-for="(tag, index) in ticket.tags.slice(0, 3)" 
                  :key="index"
                  class="tag"
                >
                  <Tag :size="10" />
                  {{ tag }}
                </span>
                <span v-if="ticket.tags.length > 3" class="tag-more">
                  +{{ ticket.tags.length - 3 }}
                </span>
              </div>
            </div>
          </td>
          
          <td>
            <div class="status-container">
              <span :class="['status-badge', getStatusColor(ticket.status)]">
                {{ ticket.status.replace('-', ' ').toUpperCase() }}
              </span>
              <div v-if="showActions === ticket.id" class="status-dropdown">
                <button
                  v-for="status in getStatusOptions(ticket.status)"
                  :key="status"
                  @click="handleStatusChange(ticket.id, status)"
                  class="status-option"
                >
                  {{ status.replace('-', ' ').toUpperCase() }}
                </button>
              </div>
            </div>
          </td>
          
          <td>
            <span :class="['status-badge', getPriorityColor(ticket.priority)]">
              {{ ticket.priority.toUpperCase() }}
            </span>
          </td>
          
          <td>
            <div class="assignee-info">
              <User :size="16" color="var(--text-secondary)" />
              {{ ticket.assignee || 'Unassigned' }}
            </div>
          </td>
          
          <td>
            <div class="date-info">
              <Calendar :size="14" />
              {{ formatDate(ticket.createdAt) }}
            </div>
          </td>
          
          <td>
            <div v-if="ticket.dueDate" class="date-info" :class="{ overdue: isOverdue(ticket.dueDate) }">
              <Calendar :size="14" />
              {{ formatDate(ticket.dueDate) }}
              <span v-if="isOverdue(ticket.dueDate)" class="overdue-badge">
                OVERDUE
              </span>
            </div>
            <span v-else class="no-date">No due date</span>
          </td>
          
          <td>
            <div class="actions-container">
              <button
                @click="showActions = showActions === ticket.id ? null : ticket.id"
                class="actions-button"
              >
                <MoreVertical :size="16" />
              </button>
              
              <div v-if="showActions === ticket.id" class="actions-dropdown">
                <button
                  @click="selectTicket(ticket)"
                  class="action-item"
                >
                  <Eye :size="14" />
                  View Details
                </button>
                
                <button
                  @click="editTicket(ticket)"
                  class="action-item"
                >
                  <Edit :size="14" />
                  Edit
                </button>
                
                <button
                  @click="handleDelete(ticket.id)"
                  class="action-item danger"
                >
                  <Trash2 :size="14" />
                  Delete
                </button>
              </div>
            </div>
          </td>
        </tr>
      </tbody>
    </table>

    <!-- Ticket Details Modal -->
    <div v-if="selectedTicket" class="modal-overlay" @click="selectedTicket = null">
      <div class="modal" @click.stop>
        <div class="modal-header">
          <h3>Ticket Details</h3>
          <button @click="selectedTicket = null" class="close-button">
            <X :size="20" />
          </button>
        </div>
        <div class="modal-body">
          <div class="ticket-details">
            <h4>{{ selectedTicket.title }}</h4>
            <p>{{ selectedTicket.description }}</p>
          </div>
          
          <div class="details-grid">
            <div class="detail-item">
              <label>Status</label>
              <span :class="['status-badge', getStatusColor(selectedTicket.status)]">
                {{ selectedTicket.status.replace('-', ' ').toUpperCase() }}
              </span>
            </div>
            
            <div class="detail-item">
              <label>Priority</label>
              <span :class="['status-badge', getPriorityColor(selectedTicket.priority)]">
                {{ selectedTicket.priority.toUpperCase() }}
              </span>
            </div>
            
            <div class="detail-item">
              <label>Assignee</label>
              <span>{{ selectedTicket.assignee || 'Unassigned' }}</span>
            </div>
            
            <div class="detail-item">
              <label>Due Date</label>
              <span>{{ selectedTicket.dueDate ? formatDate(selectedTicket.dueDate) : 'No due date' }}</span>
            </div>
          </div>
          
          <div v-if="selectedTicket.tags.length > 0" class="tags-section">
            <label>Tags</label>
            <div class="tags-list">
              <span 
                v-for="tag in selectedTicket.tags" 
                :key="tag"
                class="tag-detail"
              >
                {{ tag }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useTicketsStore } from '../../stores/tickets'
import { formatDate, getStatusColor, getPriorityColor, isOverdue } from '../../utils/validation'
import type { Ticket } from '../../types'
import { 
  MoreVertical, 
  Edit, 
  Trash2, 
  Eye, 
  Clock,
  User,
  Calendar,
  Tag,
  X
} from 'lucide-vue-next'

interface Props {
  tickets: Ticket[]
}

defineProps<Props>()

const ticketsStore = useTicketsStore()

const showActions = ref<string | null>(null)
const selectedTicket = ref<Ticket | null>(null)

const getStatusOptions = (currentStatus: Ticket['status']) => {
  const allStatuses: Ticket['status'][] = ['open', 'in-progress', 'resolved', 'closed']
  return allStatuses.filter(status => status !== currentStatus)
}

const handleStatusChange = async (ticketId: string, newStatus: Ticket['status']) => {
  await ticketsStore.updateTicketStatus(ticketId, newStatus)
  showActions.value = null
}

const handleDelete = async (ticketId: string) => {
  if (window.confirm('Are you sure you want to delete this ticket?')) {
    await ticketsStore.deleteTicket(ticketId)
    showActions.value = null
  }
}

const selectTicket = (ticket: Ticket) => {
  selectedTicket.value = ticket
  showActions.value = null
}

const editTicket = (ticket: Ticket) => {
  // Handle edit - would open edit modal
  showActions.value = null
}
</script>

<style scoped>
.empty-state {
  text-align: center;
  padding: 48px 24px;
  color: var(--text-secondary);
}

.empty-icon {
  width: 80px;
  height: 80px;
  margin: 0 auto 24px;
  background-color: var(--background);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.empty-title {
  font-size: 20px;
  font-weight: 600;
  margin-bottom: 8px;
  color: var(--text-primary);
}

.table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 0;
}

.table th,
.table td {
  padding: var(--spacing-3);
  text-align: left;
  border-bottom: 1px solid var(--border);
}

.table th {
  background-color: var(--background);
  font-weight: 600;
  color: var(--text-primary);
}

.table-row:hover {
  background-color: var(--background);
}

.ticket-info {
  /* No additional styles needed */
}

.ticket-title {
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 4px;
  font-size: 14px;
}

.ticket-description {
  color: var(--text-secondary);
  font-size: 12px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  max-width: 300px;
}

.ticket-tags {
  display: flex;
  gap: 4px;
  margin-top: 8px;
  flex-wrap: wrap;
}

.tag {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 6px;
  background-color: var(--background);
  color: var(--text-secondary);
  border-radius: 4px;
  font-size: 10px;
  font-weight: 500;
}

.tag-more {
  padding: 2px 6px;
  background-color: var(--background);
  color: var(--text-secondary);
  border-radius: 4px;
  font-size: 10px;
  font-weight: 500;
}

.status-container {
  position: relative;
}

.status-dropdown {
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  background-color: var(--surface);
  border: 1px solid var(--border);
  border-radius: 8px;
  box-shadow: var(--shadow-lg);
  z-index: 10;
  margin-top: 4px;
}

.status-option {
  width: 100%;
  padding: 8px 12px;
  border: none;
  background: none;
  text-align: left;
  font-size: 12px;
  color: var(--text-primary);
  cursor: pointer;
  border-bottom: 1px solid var(--border);
}

.status-option:hover {
  background-color: var(--background);
}

.assignee-info {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
}

.date-info {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  color: var(--text-secondary);
}

.date-info.overdue {
  color: var(--error);
}

.overdue-badge {
  padding: 2px 4px;
  background-color: var(--error);
  color: white;
  border-radius: 4px;
  font-size: 10px;
  font-weight: 500;
}

.no-date {
  color: var(--text-secondary);
  font-size: 12px;
}

.actions-container {
  position: relative;
}

.actions-button {
  background: none;
  border: none;
  cursor: pointer;
  padding: 4px;
  border-radius: 4px;
  color: var(--text-secondary);
}

.actions-button:hover {
  background-color: var(--background);
}

.actions-dropdown {
  position: absolute;
  top: 100%;
  right: 0;
  background-color: var(--surface);
  border: 1px solid var(--border);
  border-radius: 8px;
  box-shadow: var(--shadow-lg);
  z-index: 10;
  margin-top: 4px;
  min-width: 120px;
}

.action-item {
  width: 100%;
  padding: 8px 12px;
  border: none;
  background: none;
  text-align: left;
  font-size: 12px;
  color: var(--text-primary);
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 8px;
  border-bottom: 1px solid var(--border);
}

.action-item:hover {
  background-color: var(--background);
}

.action-item.danger {
  color: var(--error);
}

.action-item.danger:hover {
  background-color: rgba(239, 68, 68, 0.1);
}

.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  backdrop-filter: blur(4px);
}

.modal {
  background: var(--surface);
  border-radius: var(--border-radius);
  box-shadow: var(--shadow-lg);
  max-width: 500px;
  width: 90%;
  max-height: 90vh;
  overflow-y: auto;
}

.modal-header {
  padding: var(--spacing-6);
  border-bottom: 1px solid var(--border);
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.close-button {
  background: none;
  border: none;
  cursor: pointer;
  padding: 4px;
  color: var(--text-secondary);
}

.modal-body {
  padding: var(--spacing-6);
}

.ticket-details {
  margin-bottom: 24px;
}

.ticket-details h4 {
  margin-bottom: 8px;
  color: var(--text-primary);
}

.ticket-details p {
  color: var(--text-secondary);
  line-height: 1.6;
}

.details-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
  margin-bottom: 24px;
}

.detail-item {
  /* No additional styles needed */
}

.detail-item label {
  font-size: 12px;
  color: var(--text-secondary);
  font-weight: 500;
  display: block;
  margin-bottom: 4px;
}

.tags-section {
  /* No additional styles needed */
}

.tags-section label {
  font-size: 12px;
  color: var(--text-secondary);
  font-weight: 500;
  display: block;
  margin-bottom: 8px;
}

.tags-list {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.tag-detail {
  padding: 4px 8px;
  background-color: var(--background);
  color: var(--text-secondary);
  border-radius: 6px;
  font-size: 12px;
  font-weight: 500;
}
</style>
