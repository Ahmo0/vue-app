<template>
  <div class="landing-page">
    <CircleBackground />
    
    <!-- Header -->
    <header class="header">
      <div class="container">
        <div class="header-content">
          <!-- Logo -->
          <div class="logo">
            <div class="logo-icon">TM</div>
            <h1 class="logo-text">Ticket Manager</h1>
          </div>

          <!-- Auth Buttons -->
          <div class="auth-buttons">
            <button
              @click="authMode = 'login'"
              :class="['btn', authMode === 'login' ? 'btn-primary' : 'btn-outline']"
            >
              Sign In
            </button>
            <button
              @click="authMode = 'register'"
              :class="['btn', authMode === 'register' ? 'btn-primary' : 'btn-outline']"
            >
              Sign Up
            </button>
          </div>
        </div>
      </div>
    </header>

    <!-- Hero Section -->
    <section class="hero-section">
      <div class="container">
        <div class="hero-content">
          <!-- Left Content -->
          <div class="hero-left">
            <div class="trust-badge">
              <Star :size="16" />
              Trusted by 50+ companies worldwide
            </div>
            
            <h1 class="hero-title">
              Manage Tickets Like a Pro
            </h1>
            
            <p class="hero-description">
              The most powerful and intuitive ticket management system. 
              Streamline your support workflow, boost team productivity, 
              and deliver exceptional customer experiences.
            </p>
            
            <div class="hero-actions">
              <button class="btn btn-primary hero-btn">
                Get Started Free
                <ArrowRight :size="20" style="margin-left: 8px" />
              </button>
              <button class="btn btn-outline hero-btn">
                Watch Demo
              </button>
            </div>
            
            <!-- Stats -->
            <div class="stats-grid">
              <div v-for="(stat, index) in stats" :key="index" class="stat-item">
                <div class="stat-number">{{ stat.number }}</div>
                <div class="stat-label">{{ stat.label }}</div>
              </div>
            </div>
          </div>
          
          <!-- Right Content - Auth Form -->
          <div class="hero-right">
            <LoginForm 
              v-if="authMode === 'login'"
              @switch-to-register="authMode = 'register'"
            />
            <RegisterForm 
              v-else
              @switch-to-login="authMode = 'login'"
            />
          </div>
        </div>
      </div>
      
      <WaveBackground />
    </section>

    <!-- Features Section -->
    <section class="features-section">
      <div class="container">
        <div class="features-header">
          <h2 class="features-title">Everything You Need</h2>
          <p class="features-description">
            Powerful features designed to streamline your ticket management 
            and boost your team's productivity.
          </p>
        </div>
        
        <div class="features-grid">
          <div 
            v-for="(feature, index) in features" 
            :key="index" 
            class="feature-card"
            @mouseenter="handleCardHover"
            @mouseleave="handleCardLeave"
          >
            <div class="feature-icon">
              <component :is="feature.icon" :size="32" />
            </div>
            <h3 class="feature-title">{{ feature.title }}</h3>
            <p class="feature-description">{{ feature.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="cta-section">
      <div class="container">
        <h2 class="cta-title">Ready to Get Started?</h2>
        <p class="cta-description">
          Join thousands of teams already using Ticket Manager to streamline 
          their support operations and deliver better customer experiences.
        </p>
        <div class="cta-actions">
          <button class="btn cta-btn-primary">
            Start Free Trial
            <TrendingUp :size="20" style="margin-left: 8px" />
          </button>
          <button class="btn cta-btn-secondary">
            Contact Sales
          </button>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <footer class="footer">
      <div class="container">
        <div class="footer-content">
          <div class="footer-logo">
            <div class="logo-icon">TM</div>
            <span class="footer-text">Ticket Manager</span>
          </div>
          <p class="footer-copyright">
            © 2024 Ticket Manager. Built with React, Vue, and Twig. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { 
  Ticket, 
  BarChart3, 
  Shield, 
  Zap, 
  Users, 
  CheckCircle, 
  ArrowRight,
  Star,
  TrendingUp
} from 'lucide-vue-next'
import LoginForm from '../components/auth/LoginForm.vue'
import RegisterForm from '../components/auth/RegisterForm.vue'
import WaveBackground from '../components/WaveBackground.vue'
import CircleBackground from '../components/CircleBackground.vue'

const authMode = ref<'login' | 'register'>('login')

const features = [
  {
    icon: Ticket,
    title: 'Smart Ticket Management',
    description: 'Organize and track all your support tickets in one place with intelligent categorization and prioritization.'
  },
  {
    icon: BarChart3,
    title: 'Advanced Analytics',
    description: 'Get insights into your support performance with detailed analytics and reporting dashboards.'
  },
  {
    icon: Shield,
    title: 'Secure & Reliable',
    description: 'Enterprise-grade security with 99.9% uptime guarantee and data encryption at rest and in transit.'
  },
  {
    icon: Zap,
    title: 'Lightning Fast',
    description: 'Built for speed with modern architecture and optimized performance for handling thousands of tickets.'
  },
  {
    icon: Users,
    title: 'Team Collaboration',
    description: 'Work together seamlessly with real-time updates, comments, and assignment management.'
  },
  {
    icon: CheckCircle,
    title: 'Automated Workflows',
    description: 'Streamline your processes with automated ticket routing, status updates, and notifications.'
  }
]

const stats = [
  { number: '10K+', label: 'Tickets Resolved' },
  { number: '99.9%', label: 'Uptime' },
  { number: '50+', label: 'Happy Customers' },
  { number: '24/7', label: 'Support' }
]

const handleCardHover = (event: MouseEvent) => {
  const target = event.currentTarget as HTMLElement
  target.style.transform = 'translateY(-4px)'
  target.style.boxShadow = 'var(--shadow-lg)'
}

const handleCardLeave = (event: MouseEvent) => {
  const target = event.currentTarget as HTMLElement
  target.style.transform = 'translateY(0)'
  target.style.boxShadow = 'var(--shadow)'
}
</script>

<style scoped>
.landing-page {
  min-height: 100vh;
  position: relative;
  overflow: hidden;
}

.header {
  position: relative;
  z-index: 10;
  padding: 24px 0;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid var(--border);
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

.auth-buttons {
  display: flex;
  gap: 12px;
}

.hero-section {
  position: relative;
  z-index: 5;
  padding: 80px 0 120px;
  background: linear-gradient(135deg, rgba(99, 102, 241, 0.05), rgba(139, 92, 246, 0.05));
}

.hero-content {
  display: grid;
  grid-template-columns: 1fr 400px;
  gap: 80px;
  align-items: center;
  min-height: 500px;
}

.trust-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  background-color: rgba(99, 102, 241, 0.1);
  border-radius: 9999px;
  color: var(--primary);
  font-size: 14px;
  font-weight: 500;
  margin-bottom: 24px;
}

.hero-title {
  font-size: 56px;
  font-weight: 700;
  line-height: 1.1;
  color: var(--text-primary);
  margin-bottom: 24px;
  background: linear-gradient(135deg, var(--text-primary), var(--primary));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.hero-description {
  font-size: 20px;
  color: var(--text-secondary);
  margin-bottom: 32px;
  line-height: 1.6;
}

.hero-actions {
  display: flex;
  gap: 16px;
  margin-bottom: 48px;
}

.hero-btn {
  padding: 16px 32px;
  font-size: 16px;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 32px;
  padding: 32px;
  background-color: var(--surface);
  border-radius: 16px;
  box-shadow: var(--shadow);
}

.stat-item {
  text-align: center;
}

.stat-number {
  font-size: 32px;
  font-weight: 700;
  color: var(--primary);
  margin-bottom: 4px;
}

.stat-label {
  font-size: 14px;
  color: var(--text-secondary);
  font-weight: 500;
}

.features-section {
  padding: 120px 0;
  background-color: var(--surface);
  position: relative;
  z-index: 5;
}

.features-header {
  text-align: center;
  margin-bottom: 80px;
}

.features-title {
  font-size: 48px;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 24px;
}

.features-description {
  font-size: 20px;
  color: var(--text-secondary);
  max-width: 600px;
  margin: 0 auto;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 32px;
}

.feature-card {
  text-align: center;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  cursor: pointer;
}

.feature-icon {
  color: var(--primary);
  margin-bottom: 24px;
  display: flex;
  justify-content: center;
}

.feature-title {
  font-size: 24px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 16px;
}

.feature-description {
  color: var(--text-secondary);
  line-height: 1.6;
  font-size: 16px;
}

.cta-section {
  padding: 120px 0;
  background: linear-gradient(135deg, var(--primary), var(--secondary));
  color: white;
  text-align: center;
  position: relative;
  z-index: 5;
}

.cta-title {
  font-size: 48px;
  font-weight: 700;
  margin-bottom: 24px;
}

.cta-description {
  font-size: 20px;
  margin-bottom: 48px;
  opacity: 0.9;
  max-width: 600px;
  margin: 0 auto 48px;
}

.cta-actions {
  display: flex;
  gap: 16px;
  justify-content: center;
}

.cta-btn-primary {
  background-color: white;
  color: var(--primary);
  padding: 16px 32px;
  font-size: 16px;
  font-weight: 600;
}

.cta-btn-secondary {
  background-color: transparent;
  color: white;
  border: 2px solid white;
  padding: 16px 32px;
  font-size: 16px;
  font-weight: 600;
}

.footer {
  padding: 48px 0;
  background-color: var(--text-primary);
  color: white;
  text-align: center;
}

.footer-content {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  margin-bottom: 24px;
}

.footer-logo {
  display: flex;
  align-items: center;
  gap: 12px;
}

.footer-text {
  font-size: 20px;
  font-weight: 600;
}

.footer-copyright {
  color: rgba(255, 255, 255, 0.7);
  margin: 0;
}

@media (max-width: 768px) {
  .hero-content {
    grid-template-columns: 1fr;
    gap: 40px;
  }
  
  .hero-title {
    font-size: 40px;
  }
  
  .features-grid {
    grid-template-columns: 1fr;
  }
  
  .cta-actions {
    flex-direction: column;
    align-items: center;
  }
}
</style>
