import { defineStore } from 'pinia'
import { localCache } from './cache'
import { STORE_KEYS } from '@/const'
import { ticketApi } from '@/api/ticket'
import type { TicketInfo } from '@/types/response'

export default defineStore(STORE_KEYS.TICKET_STORE, {
  state: () => ({
    tickets: localCache.get<TicketInfo[]>(STORE_KEYS.TICKET_LIST) || [],
  }),

  getters: {
    menu: (state) =>
      state.tickets.length > 0 ? (Object.keys(state.tickets[0]) as (keyof TicketInfo)[]) : [],
  },

  actions: {
    async create(params: CreateTicketParams): Promise<void> {
      await ticketApi.createTicket(params)
      this.getList()
    },

    async getList(): Promise<TicketInfo[]> {
      const tickets = (await ticketApi.getTicketList()).data
      this.tickets = tickets
      localCache.set(STORE_KEYS.TICKET_LIST, tickets)
      return tickets
    },
  },
})
