<template>
  <section class="button">
    <div class="placeholder__bar" :style="{ background: page.color }"></div>
    <h2 class="placeholder__title">{{ page.title}}</h2>
  </section>
</template>

<script setup>
import {onMounted,ref} from 'vue';
import { useRoute } from 'vue-router'
import { useI18n } from '@/directory/directory.js'

const { t } = useI18n()
const route = useRoute()
const page=ref({color:'#ccc',title:'加载中'})
onMounted(async () => {
  const res = await fetch('/api/pages')
  const json = await res.json()
  if (json.code !== '200') return

  page.value = json.data[route.path] || page.value
})
</script>