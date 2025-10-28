<template>
  <div class="card" style="max-width: 400px; width: 100%">
    <div class="card-header">
      <h2 class="card-title" style="text-align: center; margin-bottom: 8px">
        Welcome Back
      </h2>
      <p style="text-align: center; color: var(--text-secondary)">
        Sign in to your account to continue
      </p>
    </div>

    <form @submit.prevent="handleSubmit">
      <div v-if="errors.general" class="error-message">
        <AlertCircle :size="16" />
        {{ errors.general }}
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
            placeholder="Enter your password"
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

      <button
        type="submit"
        class="btn btn-primary"
        style="width: 100%; margin-bottom: 16px"
        :disabled="isLoading"
      >
        <div v-if="isLoading" style="display: flex; align-items: center; gap: 8px">
          <div class="spinner" />
          Signing In...
        </div>
        <span v-else>Sign In</span>
      </button>

      <div style="text-align: center">
        <p style="color: var(--text-secondary); margin-bottom: 8px">
          Don't have an account?
        </p>
        <button
          type="button"
          @click="$emit('switch-to-register')"
          class="btn btn-outline"
          style="width: 100%"
          :disabled="isLoading"
        >
          Create Account
        </button>
      </div>
    </form>

    <div class="demo-accounts">
      <p style="font-weight: 600; margin-bottom: 8px">Demo Accounts:</p>
      <p><strong>Admin:</strong> admin@ticketmanager.com / admin123</p>
      <p><strong>User:</strong> user@ticketmanager.com / user123</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useAuthStore } from '../../stores/auth'
import { validateLoginForm } from '../../utils/validation'
import { Eye, EyeOff, Mail, Lock, AlertCircle } from 'lucide-vue-next'

const emit = defineEmits<{
  'switch-to-register': []
}>()

const authStore = useAuthStore()

const formData = reactive({
  email: '',
  password: '',
})

const showPassword = ref(false)
const errors = reactive<{ [key: string]: string }>({})
const isLoading = ref(false)

const clearError = (field: string) => {
  if (errors[field]) {
    errors[field] = ''
  }
}

const handleSubmit = async () => {
  const validationErrors = validateLoginForm(formData.email, formData.password)
  if (Object.keys(validationErrors).length > 0) {
    Object.assign(errors, validationErrors)
    return
  }

  isLoading.value = true
  Object.keys(errors).forEach(key => delete errors[key])

  try {
    const success = await authStore.login(formData.email, formData.password)
    if (!success) {
      errors.general = 'Invalid email or password'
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

.demo-accounts {
  margin-top: 24px;
  padding: 16px;
  background-color: var(--background);
  border-radius: 8px;
  font-size: 14px;
  color: var(--text-secondary);
}
</style>
