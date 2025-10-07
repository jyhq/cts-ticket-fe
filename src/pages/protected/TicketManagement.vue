<template>
  <el-container style="height: 100%">
    <el-header style="display: flex; align-items: center">
      <AddTicket />
    </el-header>
    <el-main style="height: calc(100vh - 220px)">
      <MyTable :data="ticketStore.tickets" :menu="ticketStore.menu" />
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
import AddTicket from '@/components/AddTicket.vue'
import MyTable from '@/components/MyTable.vue'
import { storeActions, useTicketStore } from '@/stores'
import { onMounted } from 'vue'

const ticketStore = useTicketStore()

const get_table_data = async () => {
  await storeActions.getTicketList()
}

onMounted(() => {
  get_table_data()
})
</script>
