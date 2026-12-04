<template>
  <section class="button">
    <div class="placeholder__bar" :style="{ background: page.color }"></div>
    <h2 class="placeholder__title">{{ page.title}}</h2>
  </section>
</template>

<script setup>
import axios from 'axios';
import {onMounted,ref} from 'vue';
import { useRoute } from 'vue-router'
import { useI18n } from '@/directory/directory.js'

const { t } = useI18n()
const route = useRoute()
const page=ref({color:'#ccc',title:'加载中'})

onMounted(async () => {
  try {
    const res = await axios.get('/api/pages')
    const json = res.data
    if (json.code !== '200') {
      console.warn('页面信息接口失败：', json.msg)
      return
    }
    page.value = json.data[route.path] || page.value
  } catch (err) {
    console.warn('页面信息请求失败：', err.message)
  }
})
</script>