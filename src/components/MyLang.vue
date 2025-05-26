<template>
  <el-button type="primary" link @click="changeLang">
    <svg width="25" height="25">
      <use href="#myIcon-lang" />
    </svg>
  </el-button>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { usePageStore } from '@/stores'

const pageStore = usePageStore()
const { locale } = useI18n()

const changeLang = () => {
  pageStore.changeLang()
  locale.value = pageStore.langActive
}
</script>
