<template>
  <div class="form-panel">
    <el-input
      v-model="reason"
      type="textarea"
      :rows="5"
      maxlength="200"
      show-word-limit
      :placeholder="t('delete.placeholder')"
    />

    <div class="mt16">
      <el-button type="danger" plain @click="onDelete">{{ t('delete.action') }}</el-button>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { useI18n } from '@/directory/directory.js'
import axios from "axios";

const { t } = useI18n()
const reason = ref('')

const onDelete = async () => {
  try {
    await ElMessageBox.confirm(t('delete.confirmText'), t('delete.confirmTitle'), {
      type: 'warning',
      confirmButtonText: t('common.confirm'),
      cancelButtonText: t('common.cancel'),
    })
  } catch {
    ElMessage.info(t('delete.cancelMsg'))
    return                       // 用户取消，直接结束，不要再请求
  }

  // 第二段：用户确认了，才发请求
  try {
    const res = await axios.post('/api/account/delete', { reason: reason.value })
    const json = res.data

    if (json.code !== '200') {
      ElMessage.error(json.msg)
      return
    }
    ElMessage.success(json.msg)
  } catch (err) {
    ElMessage.error('请求失败：' + err.message)
  }
}
</script>
