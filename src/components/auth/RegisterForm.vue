<template>
  <div class="card" style="max-width: 400px; width: 100%">
    <div class="card-header">
      <h2 class="card-title" style="text-align: center; margin-bottom: 8px">
        Create Account
      </h2>
      <p style="text-align: center; color: var(--text-secondary)">
        Join us and start managing your tickets
      </p>
    </div>

    <form @submit.prevent="handleSubmit">
      <div v-if="errors.general" class="error-message">
        <AlertCircle :size="16" />
        {{ errors.general }}
      </div>

      <div class="form-group">
        <label for="name" class="form-label">
          Full Name
        </label>
        <div style="position: relative">
          <User 
            :size="20" 
            style="position: absolute; left: 12px; top: 50%; transform: translateY(-50%); color: var(--text-secondary)" 
          />
          <input
            type="text"
            id="name"
            v-model="formData.name"
            class="form-input"
            :class="{ error: errors.name }"
            style="padding-left: 44px"
            placeholder="Enter your full name"
            :disabled="isLoading"
            @input="clearError('name')"
          />
        </div>
        <div v-if="errors.name" class="form-error">{{ errors.name }}</div>
      </div>

      <div class="form-group">
        <label for="email" class="form-label">
          Email Address
        </label>
        <div style="position: relative">
          <Mail 
            :size="20" 
            style="position: absolute; left: 12px; top: 50%; transform: translateY(-50%); color: var(--text-secondary)" 
          />
          <input
            type="email"
            id="email"
            v-model="formData.email"
            class="form-input"
            :class="{ error: errors.email }"
            style="padding-left: 44px"
            placeholder="Enter your email"
            :disabled="isLoading"
            @input="clearError('email')"
          />
        </div>
        <div v-if="errors.email" class="form-error">{{ errors.email }}</div>
      </div>

      <div class="form-group">
        <label for="password" class="form-label">
          Password
        </label>
        <div style="position: relative">
          <Lock 
            :size="20" 
            style="position: absolute; left: 12px; top: 50%; transform: translateY(-50%); color: var(--text-secondary)" 
          />
          <input
            :type="showPassword ? 'text' : 'password'"
            id="password"
            v-model="formData.password"
            class="form-input"
            :class="{ error: errors.password }"
            style="padding-left: 44px; padding-right: 44px"
            placeholder="Create a password"
            :disabled="isLoading"
            @input="clearError('password')"
          />
          <button
            type="button"
            @click="showPassword = !showPassword"
            class="password-toggle"
            :disabled="isLoading"
          >
            <EyeOff v-if="showPassword" :size="20" />
            <Eye v-else :size="20" />
          </button>
        </div>
        <div v-if="errors.password" class="form-error">{{ errors.password }}</div>
      </div>

      <div class="form-group">
        <label for="confirmPassword" class="form-label">
          Confirm Password
        </label>
        <div style="position: relative">
          <Lock 
            :size="20" 
            style="position: absolute; left: 12px; top: 50%; transform: translateY(-50%); color: var(--text-secondary)" 
          />
          <input
            :type="showConfirmPassword ? 'text' : 'password'"
            id="confirmPassword"
            v-model="formData.confirmPassword"
            class="form-input"
            :class="{ error: errors.confirmPassword }"
            style="padding-left: 44px; padding-right: 44px"
            placeholder="Confirm your password"
            :disabled="isLoading"
            @input="clearError('confirmPassword')"
          />
          <button
            type="button"
            @click="showConfirmPassword = !showConfirmPassword"
            class="password-toggle"
            :disabled="isLoading"
          >
            <EyeOff v-if="showConfirmPassword" :size="20" />
            <Eye v-else :size="20" />
          </button>
        </div>
        <div v-if="errors.confirmPassword" class="form-error">{{ errors.confirmPassword }}</div>
      </div>

      <button
        type="submit"
        class="btn btn-primary"
        style="width: 100%; margin-bottom: 16px"
        :disabled="isLoading"
      >
        <div v-if="isLoading" style="display: flex; align-items: center; gap: 8px">
          <div class="spinner" />
          Creating Account...
        </div>
        <span v-else>Create Account</span>
      </button>

      <div style="text-align: center">
        <p style="color: var(--text-secondary); margin-bottom: 8px">
          Already have an account?
        </p>
        <button
          type="button"
          @click="$emit('switch-to-login')"
          class="btn btn-outline"
          style="width: 100%"
          :disabled="isLoading"
        >
          Sign In
        </button>
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useAuthStore } from '../../stores/auth'
import { validateRegisterForm } from '../../utils/validation'
import { Eye, EyeOff, Mail, Lock, User, AlertCircle } from 'lucide-vue-next'

const emit = defineEmits<{
  'switch-to-login': []
}>()

const authStore = useAuthStore()

const formData = reactive({
  name: '',
  email: '',
  password: '',
  confirmPassword: '',
})

const showPassword = ref(false)
const showConfirmPassword = ref(false)
const errors = reactive<{ [key: string]: string }>({})
const isLoading = ref(false)

const clearError = (field: string) => {
  if (errors[field]) {
    errors[field] = ''
  }
}

const handleSubmit = async () => {
  const validationErrors = validateRegisterForm(
    formData.name,
    formData.email,
    formData.password,
    formData.confirmPassword
  )
  
  if (Object.keys(validationErrors).length > 0) {
    Object.assign(errors, validationErrors)
    return
  }

  isLoading.value = true
  Object.keys(errors).forEach(key => delete errors[key])

  try {
    const success = await authStore.register(formData.name, formData.email, formData.password)
    if (!success) {
      errors.general = 'Registration failed. Please try again.'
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

.password-toggle {
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  cursor: pointer;
  color: var(--text-secondary);
  padding: 4px;
}
</style>
