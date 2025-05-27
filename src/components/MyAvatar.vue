<template>
  <el-popconfirm :hide-icon="true" placement="bottom-end">
    <template #reference>
      <div class="avatar">
        <el-avatar v-if="userStore.userInfo?.avatar" :size="30" :src="userStore.userInfo?.avatar" />
        <el-avatar v-else :size="30">
          <svg width="25" height="25">
            <use href="#myIcon-unknownUser" />
          </svg>
        </el-avatar>
      </div>
    </template>
    <template #actions>
      <div class="content">
        {{ userStore.userInfo?.username }} | {{ userStore.userInfo?.roles.join(', ') }}
      </div>
    </template>
  </el-popconfirm>
</template>

<script setup lang="ts">
import { useUserStore } from '@/stores'

const userStore = useUserStore()
</script>

<style scoped lang="scss">
.avatar {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 5px;
  cursor: pointer;
}
.content {
  text-align: center;
}
</style>
