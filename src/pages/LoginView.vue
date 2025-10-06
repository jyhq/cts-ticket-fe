<template>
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
            :placeholder="$t('login.username')"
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
            :placeholder="$t('login.password')"
          /> </el-form-item
      ></el-col>
    </el-row>
    <el-row justify="center" class="my-form-item">
      <el-col :xs="20" :sm="8"
        ><el-form-item>
          <el-button :disabled="isLocked" type="primary" @click="login()" style="width: 100%">
            {{ $t('login.submit') }}
          </el-button>
        </el-form-item>
      </el-col>
    </el-row>
  </el-form>
</template>

<script lang="ts" setup>
import { reactive, ref, watch } from 'vue'
import { ElMessage, type FormInstance, type FormRules } from 'element-plus'
import { RePattern } from '@/utils/str'
import { useButtonLock } from '@/utils/lock'
import { storeActions } from '@/stores'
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
      message: t('login.nameRequired'),
    },
    {
      pattern: RePattern.email.p,
      message: `${t('login.emailRule')} ${RePattern.email.m}`,
      trigger: 'blur',
    },
  ],
  pass: [
    {
      required: true,
      trigger: 'blur',
      message: t('login.passwdRequired'),
    },
    {
      pattern: RePattern.simplePassword.p,
      message: `${t('login.passwdRule')} ${RePattern.simplePassword.m}`,
      trigger: 'blur',
    },
  ],
})

const rules = reactive<FormRules<typeof ruleForm>>(getRules())
const { isLocked, withButtonLock } = useButtonLock<[LoginParams], void>()
const login = async () => {
  if (!ruleFormRef.value) return
  ruleFormRef.value.validate(async (valid) => {
    if (valid) {
      console.debug('submit!')
      const params: LoginParams = {
        email: ruleForm.user,
        password: ruleForm.pass,
      }
      try {
        await withButtonLock(storeActions.login, params)
      } catch (error) {
        console.debug('Login error:', error)
        ElMessage({
          type: 'error',
          message: (error as Error).message || t('login.fail'),
        })
      }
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
