<template>
  <el-button type="primary" @click="open = true" link>
    <el-icon :size="30"><Guide /></el-icon>
  </el-button>

  <el-tour v-model="open" :content-style="{ maxWidth: '300px' }">
    <template v-for="(ref, index) in pageStore.tourList" :key="index">
      <el-tour-step v-if="ref" :target="ref" :description="$t(`tour.step${index + 1}`)" />
    </template>
  </el-tour>
</template>

<script setup lang="ts">
import { usePageStore } from '@/stores'
import { ref } from 'vue'
import { Guide } from '@element-plus/icons-vue'

const pageStore = usePageStore()
const open = ref(false)
</script>
