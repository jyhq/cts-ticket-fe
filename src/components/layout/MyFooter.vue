<template>
  <el-footer class="footer" height="120px">footer</el-footer>
</template>

<style scoped lang="scss">
@use '/src/assets/styles/customVar.scss' as *;

.footer {
  background-color: $color-main;
  display: flex;
  align-items: center;
  margin-top: auto; // 这将使 footer 保持在底部
}
</style>
