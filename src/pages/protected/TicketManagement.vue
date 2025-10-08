<template>
  <el-container style="height: 100%">
    <el-header style="display: flex; align-items: center">
      <AddTicket />
    </el-header>
    <el-main style="height: calc(100vh - 220px)">
      <MyTable :data="ticketStore.tickets" :menu="ticketStore.menu">
        <template #actions="{ row }">
          <el-button size="small" type="primary" @click="reject(row)"> reject </el-button>
          <el-button size="small" type="success" @click="approve(row)"> approve </el-button>
          <el-button size="small" type="danger" @click="deleteTicket(row)"> delete </el-button>
        </template>
      </MyTable>
    </el-main>
    <el-footer style="display: flex; justify-content: center; align-items: center">
      <!-- <el-pagination
        :page-size="20"
        :pager-count="11"
        layout="prev, pager, next"
        :total="1000"
      /> -->
    </el-footer>
  </el-container>
</template>

<script setup lang="ts">
import { ticketApi } from '@/api/ticket'
import AddTicket from '@/components/AddTicket.vue'
import MyTable from '@/components/MyTable.vue'
import { storeActions, useTicketStore } from '@/stores'
import type { TicketInfo } from '@/types/response'
import { onMounted } from 'vue'

const ticketStore = useTicketStore()

const get_table_data = async () => {
  await storeActions.getTicketList()
}

const deleteTicket = async (row: TicketInfo) => {
  console.debug('delete ticket:', row)
  await ticketApi.updateTicket({
    ticket_id: row.ticket_id,
    price: row.price,
    goods_link: row.goods_link,
    status: 'deleted',
  })
  get_table_data()
}

const reject = async (row: TicketInfo) => {
  console.debug('reject ticket:', row)
  await ticketApi.updateTicket({
    ticket_id: row.ticket_id,
    price: row.price,
    goods_link: row.goods_link,
    status: 'rejected',
  })
  get_table_data()
}

const approve = async (row: TicketInfo) => {
  console.debug('approve ticket:', row)
  await ticketApi.updateTicket({
    ticket_id: row.ticket_id,
    price: row.price,
    goods_link: row.goods_link,
    status: 'approved',
  })
  get_table_data()
}

onMounted(() => {
  get_table_data()
})
</script>
