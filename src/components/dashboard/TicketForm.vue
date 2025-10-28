<template>
  <div class="modal-overlay" @click="$emit('close')">
    <div class="modal" @click.stop>
      <div class="modal-header">
        <h3>{{ mode === 'create' ? 'Create New Ticket' : 'Edit Ticket' }}</h3>
        <button @click="$emit('close')" class="close-button">
          <X :size="20" />
        </button>
      </div>

      <form @submit.prevent="handleSubmit">
        <div class="modal-body">
          <div v-if="errors.general" class="error-message">
            <AlertCircle :size="16" />
            {{ errors.general }}
          </div>

          <div class="form-group">
            <label for="title" class="form-label">Title *</label>
            <input
              type="text"
              id="title"
              v-model="formData.title"
              class="form-input"
              :class="{ error: errors.title }"
              placeholder="Enter ticket title"
              :disabled="isLoading"
              @input="clearError('title')"
            />
            <div v-if="errors.title" class="form-error">{{ errors.title }}</div>
          </div>

          <div class="form-group">
            <label for="description" class="form-label">Description *</label>
            <textarea
              id="description"
              v-model="formData.description"
              class="form-input"
              :class="{ error: errors.description }"
              placeholder="Describe the issue or request"
              rows="4"
              :disabled="isLoading"
              style="resize: vertical; min-height: 100px"
              @input="clearError('description')"
            />
            <div v-if="errors.description" class="form-error">{{ errors.description }}</div>
          </div>

          <div class="form-row">
            <div class="form-group">
              <label for="priority" class="form-label">Priority *</label>
              <select
                id="priority"
                v-model="formData.priority"
                class="form-input"
                :class="{ error: errors.priority }"
                :disabled="isLoading"
                @change="clearError('priority')"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
              <div v-if="errors.priority" class="form-error">{{ errors.priority }}</div>
            </div>

            <div class="form-group">
              <label for="assignee" class="form-label">Assignee</label>
              <input
                type="text"
                id="assignee"
                v-model="formData.assignee"
                class="form-input"
                placeholder="Assign to team member"
                :disabled="isLoading"
              />
            </div>
          </div>

          <div class="form-group">
            <label for="dueDate" class="form-label">Due Date</label>
            <input
              type="datetime-local"
              id="dueDate"
              v-model="formData.dueDate"
              class="form-input"
              :class="{ error: errors.dueDate }"
              :disabled="isLoading"
              @change="clearError('dueDate')"
            />
            <div v-if="errors.dueDate" class="form-error">{{ errors.dueDate }}</div>
          </div>

          <div class="form-group">
            <label class="form-label">Tags</label>
            <div class="tag-input-container">
              <input
                type="text"
                v-model="tagInput"
                @keypress="handleKeyPress"
                class="form-input"
                placeholder="Add a tag"
                :disabled="isLoading || formData.tags.length >= 5"
                style="flex: 1"
              />
              <button
                type="button"
                @click="addTag"
                class="btn btn-outline"
                :disabled="isLoading || !tagInput.trim() || formData.tags.length >= 5"
              >
                Add
              </button>
            </div>
            <div v-if="formData.tags.length > 0" class="tags-display">
              <span
                v-for="(tag, index) in formData.tags"
                :key="index"
                class="tag-item"
              >
                {{ tag }}
                <button
                  type="button"
                  @click="removeTag(tag)"
                  class="tag-remove"
                  :disabled="isLoading"
                >
                  <X :size="12" />
                </button>
              </span>
            </div>
            <div v-if="errors.tags" class="form-error">{{ errors.tags }}</div>
            <div class="tag-help">Maximum 5 tags allowed</div>
          </div>
        </div>

        <div class="modal-footer">
          <button
            type="button"
            @click="$emit('close')"
            class="btn btn-outline"
            :disabled="isLoading"
          >
            Cancel
          </button>
          <button
            type="submit"
            class="btn btn-primary"
            :disabled="isLoading"
          >
            <div v-if="isLoading" class="loading-content">
              <div class="spinner" />
              {{ mode === 'create' ? 'Creating...' : 'Saving...' }}
            </div>
            <span v-else>{{ mode === 'create' ? 'Create Ticket' : 'Save Changes' }}</span>
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { useTicketsStore } from '../../stores/tickets'
import { validateTicketForm } from '../../utils/validation'
import type { TicketFormData } from '../../types'
import { X, AlertCircle } from 'lucide-vue-next'

interface Props {
  ticket?: TicketFormData
  mode?: 'create' | 'edit'
}

const props = withDefaults(defineProps<Props>(), {
  mode: 'create'
})

const emit = defineEmits<{
  close: []
  success: []
}>()

const ticketsStore = useTicketsStore()

const formData = reactive<TicketFormData>({
  title: '',
  description: '',
  priority: 'medium',
  assignee: '',
  dueDate: '',
  tags: [],
})

const tagInput = ref('')
const errors = reactive<{ [key: string]: string }>({})
const isLoading = ref(false)

onMounted(() => {
  if (props.ticket) {
    Object.assign(formData, props.ticket)
  }
})

const clearError = (field: string) => {
  if (errors[field]) {
    errors[field] = ''
  }
}

const addTag = () => {
  if (tagInput.value.trim() && !formData.tags.includes(tagInput.value.trim()) && formData.tags.length < 5) {
    formData.tags.push(tagInput.value.trim())
    tagInput.value = ''
  }
}

const removeTag = (tagToRemove: string) => {
  formData.tags = formData.tags.filter(tag => tag !== tagToRemove)
}

const handleKeyPress = (e: KeyboardEvent) => {
  if (e.key === 'Enter') {
    e.preventDefault()
    addTag()
  }
}

const handleSubmit = async () => {
  const validationErrors = validateTicketForm(formData)
  if (Object.keys(validationErrors).length > 0) {
    Object.assign(errors, validationErrors)
    return
  }

  isLoading.value = true
  Object.keys(errors).forEach(key => delete errors[key])

  try {
    let success = false
    if (props.mode === 'create') {
      success = await ticketsStore.addTicket(formData)
    } else {
      // For edit mode, we'd need the ticket ID
      // success = await ticketsStore.updateTicket(ticketId, formData)
    }
    
    if (success) {
      emit('success')
    } else {
      errors.general = 'Failed to save ticket. Please try again.'
    }
  } catch (error) {
    errors.general = 'An error occurred. Please try again.'
  } finally {
    isLoading.value = false
  }
}
</script>

<style scoped>
.error-message {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px;
  background-color: #fee2e2;
  color: #dc2626;
  border-radius: 8px;
  margin-bottom: 16px;
  font-size: 14px;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.tag-input-container {
  display: flex;
  gap: 8px;
  margin-bottom: 8px;
}

.tags-display {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.tag-item {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 4px 8px;
  background-color: var(--background);
  color: var(--text-primary);
  border-radius: 6px;
  font-size: 12px;
  font-weight: 500;
}

.tag-remove {
  background: none;
  border: none;
  cursor: pointer;
  color: var(--text-secondary);
  padding: 0;
  margin-left: 4px;
}

.tag-help {
  font-size: 12px;
  color: var(--text-secondary);
  margin-top: 4px;
}

.loading-content {
  display: flex;
  align-items: center;
  gap: 8px;
}

.close-button {
  background: none;
  border: none;
  cursor: pointer;
  padding: 4px;
  color: var(--text-secondary);
}
</style>
