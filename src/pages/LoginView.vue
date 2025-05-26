<template>
  <el-container>
    <el-main style="padding-top: 30vh">
      <MyLang />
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
                :placeholder="$t('message.login.username')"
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
                :placeholder="$t('message.login.password')"
              /> </el-form-item
          ></el-col>
        </el-row>
        <el-row justify="center" class="my-form-item">
          <el-col :xs="20" :sm="8"
            ><el-form-item>
              <el-button :disabled="isLocked" type="primary" @click="login()" style="width: 100%">
                {{ $t('message.login.submit') }}
              </el-button>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form></el-main
    >
  </el-container>
</template>

<script lang="ts" setup>
import { reactive, ref, watch } from 'vue'
import type { FormInstance, FormRules } from 'element-plus'
import { RePattern } from '@/utils/str'
import { useButtonLock } from '@/utils/lock'
import { storeActions } from '@/stores'
import MyLang from '@/components/MyLang.vue'
import { useI18n } from 'vue-i18n'

const { locale, t } = useI18n()
const ruleFormRef = ref<FormInstance>()
const ruleForm = reactive({
  user: '',
  pass: '',
})
const getRules = (): FormRules<typeof ruleForm> => ({
  user: [
    {
      required: true,
      trigger: 'blur',
      message: t('message.login.nameRequired'),
    },
    {
      pattern: RePattern.cnEnNum.p,
      message: `${t('message.login.nameRule')} ${RePattern.cnEnNum.m}`,
      trigger: 'blur',
    },
  ],
  pass: [
    {
      required: true,
      trigger: 'blur',
      message: t('message.login.passwdRequired'),
    },
    {
      pattern: RePattern.password.p,
      message: `${t('message.login.passwdRule')} ${RePattern.password.m}`,
      trigger: 'blur',
    },
  ],
})

const rules = reactive<FormRules<typeof ruleForm>>(getRules())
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
      withButtonLock(storeActions.login, params)
    } else {
      console.debug('error submit!')
    }
  })
}

watch(locale, () => {
  Object.assign(rules, getRules())
})
</script>

<style scoped>
.my-form-item {
  margin-bottom: 16px;
}
</style>
