<template>
  <el-container style="height: 100%">
    <el-header style="display: flex; align-items: center"> </el-header>
    <el-main style="height: calc(100vh - 220px)">
      <MyTable
        :data="userStore.userList"
        :menu="userStore.menu.filter((item) => item !== 'avatar')"
      >
        <template #actions="{ row }">
          <el-button size="small" type="danger" @click="deleteUser(row)"> delete </el-button>
          <el-button size="small" type="primary" @click="recoverUser(row)"> recover </el-button>
        </template>
      </MyTable>
    </el-main>
    <el-footer style="display: flex; justify-content: center; align-items: center"> </el-footer>
  </el-container>
</template>

<script setup lang="ts">
import { userApi } from '@/api/user'
import MyTable from '@/components/MyTable.vue'
import { storeActions, useUserStore } from '@/stores'
import type { UserInfo } from '@/types/response'
import { onMounted } from 'vue'

const userStore = useUserStore()

const get_table_data = async () => {
  await storeActions.getUserList()
}

const deleteUser = async (row: UserInfo) => {
  console.debug('delete user:', row)
  await userApi.userDelete({ email: row.email })
  get_table_data()
}

const recoverUser = async (row: UserInfo) => {
  console.debug('recover user:', row)
  await userApi.userUpdate({ email: row.email, deleted: false, role: row.role })
  get_table_data()
}

onMounted(() => {
  get_table_data()
})
</script>
