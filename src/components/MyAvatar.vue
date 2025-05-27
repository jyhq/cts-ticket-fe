<template>
  <el-avatar v-if="userStore.userInfo?.avatar" :size="30" :src="userStore.userInfo?.avatar" />
  <el-avatar v-else :size="30">
    <svg width="25" height="25">
      <use href="#myIcon-unknownUser" />
    </svg>
  </el-avatar>
</template>

<script setup lang="ts">
import { useUserStore } from '@/stores'

const userStore = useUserStore()
</script>
