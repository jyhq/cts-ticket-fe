<template>
  <div class="flex flex-wrap gap-1">
    <el-button class="!ml-0" plain @click="dialogFormVisible = true"> Create Ticket </el-button>
  </div>

  <el-dialog v-model="dialogFormVisible" title="Ticket" width="500">
    <el-form :model="form">
      <el-form-item label="Price" :label-width="formLabelWidth">
        <el-input v-model="form.price" autocomplete="off" />
      </el-form-item>
      <el-form-item label="Goods link" :label-width="formLabelWidth">
        <el-input v-model="form.goods_link" autocomplete="off" />
      </el-form-item>
      <el-form-item label="Notes" :label-width="formLabelWidth">
        <el-input v-model="form.notes" autocomplete="off" />
      </el-form-item>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="dialogFormVisible = false">Cancel</el-button>
        <el-button type="primary" @click="createTicket"> Confirm </el-button>
      </div>
    </template>
  </el-dialog>
</template>

<script lang="ts" setup>
import { storeActions } from '@/stores'
import { reactive, ref } from 'vue'

const dialogFormVisible = ref(false)
const formLabelWidth = '140px'

const form = reactive({
  price: '',
  goods_link: '',
  notes: '',
})

const createTicket = () => {
  console.log('create ticket', form)
  dialogFormVisible.value = false

  storeActions.createTicket({
    ...form,
    price: Number(form.price),
  })
}
</script>
