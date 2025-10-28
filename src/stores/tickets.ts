import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Ticket, TicketFormData, Analytics } from '../types'

// Mock data for demonstration
const mockTickets: Ticket[] = [
  {
    id: '1',
    title: 'Website Login Issue',
    description: 'Users are unable to log in to the website. Getting 500 error.',
    status: 'open',
    priority: 'high',
    assignee: 'John Doe',
    createdBy: 'admin',
    createdAt: '2024-01-15T10:30:00Z',
    updatedAt: '2024-01-15T10:30:00Z',
    dueDate: '2024-01-20T17:00:00Z',
    tags: ['bug', 'authentication'],
  },
  {
    id: '2',
    title: 'Feature Request: Dark Mode',
    description: 'Add dark mode toggle to the application interface.',
    status: 'in-progress',
    priority: 'medium',
    assignee: 'Jane Smith',
    createdBy: 'user',
    createdAt: '2024-01-14T14:20:00Z',
    updatedAt: '2024-01-16T09:15:00Z',
    dueDate: '2024-01-25T17:00:00Z',
    tags: ['feature', 'ui'],
  },
  {
    id: '3',
    title: 'Database Performance',
    description: 'Database queries are running slowly on the reports page.',
    status: 'resolved',
    priority: 'high',
    assignee: 'Mike Johnson',
    createdBy: 'admin',
    createdAt: '2024-01-10T08:45:00Z',
    updatedAt: '2024-01-16T16:30:00Z',
    dueDate: '2024-01-18T17:00:00Z',
    tags: ['performance', 'database'],
  },
  {
    id: '4',
    title: 'Mobile Responsiveness',
    description: 'Fix mobile layout issues on the dashboard page.',
    status: 'closed',
    priority: 'medium',
    assignee: 'Sarah Wilson',
    createdBy: 'user',
    createdAt: '2024-01-08T11:15:00Z',
    updatedAt: '2024-01-12T14:20:00Z',
    dueDate: '2024-01-15T17:00:00Z',
    tags: ['mobile', 'responsive'],
  },
]

export const useTicketsStore = defineStore('tickets', () => {
  const tickets = ref<Ticket[]>([])
  const isLoading = ref(false)
  const error = ref<string | null>(null)
  const filters = ref({
    status: '',
    priority: '',
    assignee: ''
  })

  const filteredTickets = computed(() => {
    return tickets.value.filter(ticket => {
      const matchesStatus = !filters.value.status || ticket.status === filters.value.status
      const matchesPriority = !filters.value.priority || ticket.priority === filters.value.priority
      const matchesAssignee = !filters.value.assignee || ticket.assignee === filters.value.assignee
      
      return matchesStatus && matchesPriority && matchesAssignee
    })
  })

  const analytics = computed((): Analytics => {
    const now = new Date()
    
    return {
      totalTickets: tickets.value.length,
      openTickets: tickets.value.filter(t => t.status === 'open').length,
      inProgressTickets: tickets.value.filter(t => t.status === 'in-progress').length,
      resolvedTickets: tickets.value.filter(t => t.status === 'resolved').length,
      closedTickets: tickets.value.filter(t => t.status === 'closed').length,
      highPriorityTickets: tickets.value.filter(t => t.priority === 'high').length,
      overdueTickets: tickets.value.filter(t => {
        if (!t.dueDate) return false
        return new Date(t.dueDate) < now && !['resolved', 'closed'].includes(t.status)
      }).length,
    }
  })

  const loadTickets = () => {
    try {
      const savedTickets = localStorage.getItem('ticketManagerTickets')
      if (savedTickets) {
        tickets.value = JSON.parse(savedTickets)
      } else {
        // Initialize with mock data
        tickets.value = mockTickets
        localStorage.setItem('ticketManagerTickets', JSON.stringify(mockTickets))
      }
    } catch (error) {
      console.error('Error loading tickets:', error)
      error.value = 'Failed to load tickets'
    }
  }

  const addTicket = async (ticketData: TicketFormData): Promise<boolean> => {
    try {
      isLoading.value = true
      error.value = null
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500))
      
      const newTicket: Ticket = {
        id: Date.now().toString(),
        ...ticketData,
        status: 'open',
        createdBy: 'current-user', // In real app, get from auth store
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }
      
      tickets.value.push(newTicket)
      localStorage.setItem('ticketManagerTickets', JSON.stringify(tickets.value))
      
      return true
    } catch (err) {
      console.error('Error adding ticket:', err)
      error.value = 'Failed to add ticket'
      return false
    } finally {
      isLoading.value = false
    }
  }

  const updateTicket = async (id: string, ticketData: Partial<TicketFormData>): Promise<boolean> => {
    try {
      isLoading.value = true
      error.value = null
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500))
      
      const ticketIndex = tickets.value.findIndex(ticket => ticket.id === id)
      if (ticketIndex === -1) {
        error.value = 'Ticket not found'
        return false
      }
      
      tickets.value[ticketIndex] = {
        ...tickets.value[ticketIndex],
        ...ticketData,
        updatedAt: new Date().toISOString(),
      }
      
      localStorage.setItem('ticketManagerTickets', JSON.stringify(tickets.value))
      return true
    } catch (err) {
      console.error('Error updating ticket:', err)
      error.value = 'Failed to update ticket'
      return false
    } finally {
      isLoading.value = false
    }
  }

  const deleteTicket = async (id: string): Promise<boolean> => {
    try {
      isLoading.value = true
      error.value = null
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500))
      
      const ticketIndex = tickets.value.findIndex(ticket => ticket.id === id)
      if (ticketIndex === -1) {
        error.value = 'Ticket not found'
        return false
      }
      
      tickets.value.splice(ticketIndex, 1)
      localStorage.setItem('ticketManagerTickets', JSON.stringify(tickets.value))
      
      return true
    } catch (err) {
      console.error('Error deleting ticket:', err)
      error.value = 'Failed to delete ticket'
      return false
    } finally {
      isLoading.value = false
    }
  }

  const updateTicketStatus = async (id: string, status: Ticket['status']): Promise<boolean> => {
    return updateTicket(id, { status })
  }

  const setFilters = (newFilters: Partial<typeof filters.value>) => {
    filters.value = { ...filters.value, ...newFilters }
  }

  return {
    tickets,
    isLoading,
    error,
    filters,
    filteredTickets,
    analytics,
    loadTickets,
    addTicket,
    updateTicket,
    deleteTicket,
    updateTicketStatus,
    setFilters
  }
})
