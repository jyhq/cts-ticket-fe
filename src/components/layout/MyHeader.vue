<template>
  <el-header class="header">
    <div class="header-left">
      <el-button @click="pageStore.exchangeSide" class="collapse-btn">
        <el-icon :size="25">
          <component :is="pageStore.sideOpen ? Expand : Fold" />
        </el-icon>
      </el-button>
    </div>
    <div>
      <el-space wrap
        ><el-switch v-model="isDark" size="large">
          <template #active-action>
            <el-icon :size="20"><Moon /></el-icon>
          </template>
          <template #inactive-action>
            <el-icon :size="20"><Sunny /></el-icon>
          </template>
        </el-switch>
        <el-button ref="customColorPickerRef" type="primary" @click="showPopper" link>
          <el-icon :size="25"><BrushFilled /></el-icon>
        </el-button>
        <el-button type="primary" link @click="changeLang">
          <svg width="25" height="25">
            <use href="#myIcon-lang" />
          </svg>
        </el-button>
        <el-color-picker
          ref="colorPickerRef"
          v-model="color"
          show-alpha
          :predefine="predefineColors"
          @change="themeStore.changePrimary(color)"
          :popper-class="popperClassName"
          style="display: none"
      /></el-space>
    </div>
  </el-header>
</template>

<script setup lang="ts">
import { CSS_VARS } from '@/const'
import { usePageStore, useThemeStore } from '@/stores'
import { setCssVar } from '@/utils/html'
import { BrushFilled, Sunny, Moon, Expand, Fold } from '@element-plus/icons-vue'
import type { ElColorPicker, ElButton } from 'element-plus'
import { ref } from 'vue'
import { useDark } from '@vueuse/core'
import { useI18n } from 'vue-i18n'

const pageStore = usePageStore()
const { locale } = useI18n()

// dark mode
const isDark = useDark({
  selector: 'html',
  attribute: 'class',
  valueDark: 'dark',
  valueLight: 'light',
})

// color picker
const themeStore = useThemeStore()
const color = ref(themeStore.primary)
const predefineColors = ref(themeStore.list)

const colorPickerRef = ref<InstanceType<typeof ElColorPicker>>()
const customColorPickerRef = ref<InstanceType<typeof ElButton>>()
const popperClassName = 'color-popper'

const showPopper = async () => {
  const customColorButton: HTMLButtonElement = customColorPickerRef.value?.$el
  const buttonRect = customColorButton.getBoundingClientRect()
  const popper: HTMLDivElement | null = document.querySelector(`.${popperClassName}`)

  if (popper) {
    setCssVar(CSS_VARS.POPPER_BOTTOM, String(buttonRect.bottom) + 'px')
    setCssVar(CSS_VARS.POPPER_RIGHT, String(window.innerWidth - buttonRect.right) + 'px')
    colorPickerRef.value?.show()
  }
}

const changeLang = () => {
  pageStore.changeLang()
  locale.value = pageStore.langActive
}
</script>

<style scoped lang="scss">
@use '/src/assets/styles/customVar.scss' as *;

.header {
  height: 50px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid $color-main;
  padding: 0 !important;

  &-left {
    height: 100%;

    .collapse-btn {
      height: 100%;
      border: none;
      border-radius: 0;
    }
  }
}
:global(.color-popper) {
  inset: var(--popper-bottom, 0px) var(--popper-right, 0px) auto auto !important;
}

.el-switch {
  --el-switch-border-color: #{$color-main};
  --el-switch-off-color: #{$color-light};
  --el-switch-on-color: none;
  padding: 0 6px;
}

.el-icon {
  color: #{$color-main};
}
</style>
