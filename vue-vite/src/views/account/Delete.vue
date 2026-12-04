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
  const res = await fetch('/api/account/delete', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ reason: reason.value }),
  })
  const json = await res.json()

  if (json.code !== '200') {
    ElMessage.error(json.msg)
    return
  }
  ElMessage.success(json.msg)
}
</script>
