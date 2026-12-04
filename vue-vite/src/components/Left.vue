<template>
  <aside class="side">
    <div class="side__head">
      <el-avatar :size="56" :src="store.avatar" />
      <span class="side__name">{{ store.name }}</span>
    </div>

    <el-menu class="side__button" :default-active="route.path" @select="go">
      <el-menu-item v-for="item in items" :key="item.path" :index="item.path">
        <el-icon><component :is="item.icon" /></el-icon>
        <template #title>{{ t(item.key) }}</template>
      </el-menu-item>
    </el-menu>
  </aside>
</template>

<script setup>
import {onMounted,ref} from 'vue';
import { useRoute, useRouter } from 'vue-router'
import { useI18n } from '@/directory/directory.js'
import { userStore as store } from '@/stores/user'

const { t } = useI18n()
const route = useRoute()
const router = useRouter()

const items=ref([])

onMounted(async () => {
  const res = await fetch('/api/nav')
  const json = await res.json()
  if (json.code !== '200') return
  items.value = json.data
})

const go = (index) => router.push(index)
</script>
