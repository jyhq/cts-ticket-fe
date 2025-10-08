import { Apis } from '@/settings/apiMeta'
import {
  TicketCreateResponseSchema,
  TicketListResponseSchema,
  type TicketCreateResponse,
  type TicketListResponse,
} from '@/types/response'

async function createTicket(params: CreateTicketParams): Promise<TicketCreateResponse> {
  const res = await Apis.useMockApi(Apis.createTicket, params)
  return TicketCreateResponseSchema.parse(res)
}

async function updateTicket(params: TicketUpdateParams): Promise<number> {
  const res = await Apis.useMockApi(Apis.ticketUpdate, params)
  return res.data
}

async function getTicketList(): Promise<TicketListResponse> {
  const res = await Apis.useMockApi(Apis.ticketList, null)
  return TicketListResponseSchema.parse(res)
}

export const ticketApi = {
  getTicketList,
  createTicket,
  updateTicket,
}
