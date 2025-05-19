<template>
  <el-footer class="footer" height="120px">footer</el-footer>
</template>

<style scoped lang="scss">
@use '/src/assets/styles/index.scss' as *;

.footer {
  background-color: $color-primary;
  display: flex;
  align-items: center;
  color: $color-white;
  margin-top: auto; // 这将使 footer 保持在底部
}
</style>
