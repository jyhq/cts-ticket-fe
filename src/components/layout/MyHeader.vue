<template>
  <el-header class="header">
    <span>Header</span>
    <el-button type="primary" circle>
      <el-icon :size="20"><Brush /></el-icon>
    </el-button>
    <el-button ref="customColorPickerRef" type="primary" @click="showPopper" circle>
      <el-icon :size="20"><Brush /></el-icon>
    </el-button>
    <el-button type="primary" circle>
      <el-icon :size="20"><Share /></el-icon>
    </el-button>
    <el-color-picker
      ref="colorPickerRef"
      v-model="color"
      show-alpha
      :predefine="predefineColors"
      @change="themeStore.changePrimary(color)"
      :popper-class="popperClassName"
      style="display: none"
    />
  </el-header>
</template>

<script setup lang="ts">
import { CSS_VARS } from '@/const'
import { useThemeStore } from '@/stores'
import { setCssVar } from '@/utils/html'
import { Brush, Share } from '@element-plus/icons-vue'
import type { ElColorPicker, ElButton } from 'element-plus'
import { ref } from 'vue'

const colorPickerRef = ref<InstanceType<typeof ElColorPicker>>()
const customColorPickerRef = ref<InstanceType<typeof ElButton>>()
const popperClassName = 'color-popper'

const showPopper = async () => {
  const customColorButton: HTMLButtonElement = customColorPickerRef.value?.$el
  const buttonRect = customColorButton.getBoundingClientRect()
  const popper: HTMLDivElement | null = document.querySelector(`.${popperClassName}`)
  console.debug(popper, buttonRect)

  if (popper) {
    setCssVar(CSS_VARS.POPPER_BOTTOM, String(buttonRect.bottom) + 'px')
    setCssVar(CSS_VARS.POPPER_RIGHT, String(window.innerWidth - buttonRect.right) + 'px')
    colorPickerRef.value?.show()
  }
}

const themeStore = useThemeStore()
const color = ref(themeStore.primary)
const predefineColors = ref(themeStore.list)
</script>

<style scoped lang="scss">
@use '/src/assets/styles/index.scss' as *;

.header {
  background-color: $color-primary;
  display: flex;
  align-items: center;
  color: $color-white;
  justify-content: space-between;
}
:global(.color-popper) {
  inset: var(--popper-bottom, 0px) var(--popper-right, 0px) auto auto !important;
}
</style>
