<template>
  <div class="analytics-grid">
    <div 
      v-for="(card, index) in cards" 
      :key="index"
      class="analytics-card"
      @mouseenter="handleCardHover"
      @mouseleave="handleCardLeave"
    >
      <!-- Background Pattern -->
      <div class="card-pattern" :style="{ backgroundColor: card.bgColor }"></div>
      
      <div class="card-content">
        <div class="card-header">
          <div 
            class="card-icon"
            :style="{ 
              backgroundColor: card.bgColor,
              color: card.color 
            }"
          >
            <component :is="card.icon" :size="24" />
          </div>
          
          <div 
            class="card-change"
            :class="card.changeType"
          >
            {{ card.changeType === 'positive' ? '↗' : '↘' }}
            {{ card.change }}
          </div>
        </div>
        
        <div class="card-body">
          <div class="card-value">{{ card.value }}</div>
          <div class="card-title">{{ card.title }}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { Analytics } from '../../types'
import { 
  Ticket, 
  Clock, 
  CheckCircle, 
  XCircle, 
  AlertTriangle, 
  TrendingUp,
  Users
} from 'lucide-vue-next'

interface Props {
  analytics: Analytics
}

const props = defineProps<Props>()

const cards = computed(() => [
  {
    title: 'Total Tickets',
    value: props.analytics.totalTickets,
    icon: Ticket,
    color: 'var(--primary)',
    bgColor: 'rgba(99, 102, 241, 0.1)',
    change: '+12%',
    changeType: 'positive' as const
  },
  {
    title: 'Open Tickets',
    value: props.analytics.openTickets,
    icon: Clock,
    color: 'var(--warning)',
    bgColor: 'rgba(245, 158, 11, 0.1)',
    change: '+5%',
    changeType: 'negative' as const
  },
  {
    title: 'In Progress',
    value: props.analytics.inProgressTickets,
    icon: TrendingUp,
    color: 'var(--secondary)',
    bgColor: 'rgba(139, 92, 246, 0.1)',
    change: '+8%',
    changeType: 'positive' as const
  },
  {
    title: 'Resolved',
    value: props.analytics.resolvedTickets,
    icon: CheckCircle,
    color: 'var(--success)',
    bgColor: 'rgba(16, 185, 129, 0.1)',
    change: '+15%',
    changeType: 'positive' as const
  },
  {
    title: 'Closed',
    value: props.analytics.closedTickets,
    icon: XCircle,
    color: 'var(--text-secondary)',
    bgColor: 'rgba(100, 116, 139, 0.1)',
    change: '+3%',
    changeType: 'positive' as const
  },
  {
    title: 'High Priority',
    value: props.analytics.highPriorityTickets,
    icon: AlertTriangle,
    color: 'var(--error)',
    bgColor: 'rgba(239, 68, 68, 0.1)',
    change: '-2%',
    changeType: 'positive' as const
  },
  {
    title: 'Overdue',
    value: props.analytics.overdueTickets,
    icon: Clock,
    color: 'var(--error)',
    bgColor: 'rgba(239, 68, 68, 0.1)',
    change: props.analytics.overdueTickets > 0 ? 'Urgent' : 'None',
    changeType: props.analytics.overdueTickets > 0 ? 'negative' as const : 'positive' as const
  },
  {
    title: 'Team Members',
    value: 8,
    icon: Users,
    color: 'var(--primary)',
    bgColor: 'rgba(99, 102, 241, 0.1)',
    change: '+2',
    changeType: 'positive' as const
  }
])

const handleCardHover = (event: MouseEvent) => {
  const target = event.currentTarget as HTMLElement
  target.style.transform = 'translateY(-2px)'
  target.style.boxShadow = 'var(--shadow-lg)'
}

const handleCardLeave = (event: MouseEvent) => {
  const target = event.currentTarget as HTMLElement
  target.style.transform = 'translateY(0)'
  target.style.boxShadow = 'var(--shadow)'
}
</script>

<style scoped>
.analytics-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 24px;
  margin-bottom: 32px;
}

.analytics-card {
  padding: 24px;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  background: var(--surface);
  border-radius: var(--border-radius);
  box-shadow: var(--shadow);
  border: 1px solid var(--border);
}

.card-pattern {
  position: absolute;
  top: -20px;
  right: -20px;
  width: 80px;
  height: 80px;
  border-radius: 50%;
  opacity: 0.3;
}

.card-content {
  position: relative;
  z-index: 1;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 16px;
}

.card-icon {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.card-change {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
}

.card-change.positive {
  background-color: rgba(16, 185, 129, 0.1);
  color: var(--success);
}

.card-change.negative {
  background-color: rgba(239, 68, 68, 0.1);
  color: var(--error);
}

.card-body {
  /* No additional styles needed */
}

.card-value {
  font-size: 32px;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 4px;
  line-height: 1;
}

.card-title {
  font-size: 14px;
  color: var(--text-secondary);
  font-weight: 500;
}
</style>
