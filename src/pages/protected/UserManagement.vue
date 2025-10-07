<template>
  <el-container style="height: 100%">
    <el-header style="display: flex; align-items: center"> </el-header>
    <el-main style="height: calc(100vh - 220px)">
      <MyTable :data="userStore.userList" :menu="userStore.menu" />
    </el-main>
    <el-footer style="display: flex; justify-content: center; align-items: center"> </el-footer>
  </el-container>
</template>

<script setup lang="ts">
import MyTable from '@/components/MyTable.vue'
import { storeActions, useUserStore } from '@/stores'
import { onMounted } from 'vue'

const userStore = useUserStore()

const get_table_data = async () => {
  await storeActions.getUserList()
}

onMounted(() => {
  get_table_data()
})
</script>
