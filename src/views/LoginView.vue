<template>
  <el-container>
    <el-main style="padding-top: 30vh">
      <el-form
        ref="ruleFormRef"
        style="width: 100%"
        :model="ruleForm"
        status-icon
        :rules="rules"
        size="large"
      >
        <el-row justify="center" class="my-form-item">
          <el-col :xs="20" :sm="8"
            ><el-form-item prop="user">
              <el-input
                v-model="ruleForm.user"
                type="text"
                autocomplete="on"
                placeholder="username"
              /> </el-form-item
          ></el-col>
        </el-row>
        <el-row justify="center" class="my-form-item">
          <el-col :xs="20" :sm="8"
            ><el-form-item prop="pass">
              <el-input
                v-model="ruleForm.pass"
                type="password"
                autocomplete="off"
                placeholder="password"
              /> </el-form-item
          ></el-col>
        </el-row>
        <el-row justify="center" class="my-form-item">
          <el-col :xs="20" :sm="8"
            ><el-form-item>
              <el-button :disabled="isLocked" type="primary" @click="login()" style="width: 100%">
                Submit
              </el-button>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form></el-main
    >
  </el-container>
</template>

<script lang="ts" setup>
import { reactive, ref } from 'vue'
import type { FormInstance, FormRules } from 'element-plus'
import { RePattern } from '@/utils/str'
import { useAuthStore } from '@/stores/userInfo'
import { useButtonLock } from '@/utils/lock'

const ruleFormRef = ref<FormInstance>()
const ruleForm = reactive({
  user: '',
  pass: '',
})
const rules = reactive<FormRules<typeof ruleForm>>({
  user: [
    {
      required: true,
      trigger: 'blur',
      message: 'username is required',
    },
    {
      pattern: RePattern.cnEnNum.p,
      message: `username should comply with the rules: ${RePattern.cnEnNum.m}`,
      trigger: 'blur',
    },
  ],
  pass: [
    {
      required: true,
      trigger: 'blur',
      message: 'password is required',
    },
    {
      pattern: RePattern.password.p,
      message: `password should comply with the rules: ${RePattern.password.m}`,
      trigger: 'blur',
    },
  ],
})
const { isLocked, withButtonLock } = useButtonLock<[LoginParams], void>()
const login = () => {
  if (!ruleFormRef.value) return
  ruleFormRef.value.validate((valid) => {
    if (valid) {
      console.debug('submit!')
      const params: LoginParams = {
        username: ruleForm.user,
        password: ruleForm.pass,
      }
      const authStore = useAuthStore()
      withButtonLock(authStore.login, params)
    } else {
      console.debug('error submit!')
    }
  })
}
</script>

<style scoped>
.my-form-item {
  margin-bottom: 16px;
}
</style>
