import { reactive } from 'vue'
import axios from "axios";
import headUrl from '@/assets/head.png'
import blueUrl from '@/assets/blue.png'

export const userStore = reactive({
  name: '覃青山',
  id: '301692714',
  gender: 'male',
  phone: '177****0053',
  company: '重庆理工大学',
  avatar: headUrl,
  tapAvatar: blueUrl,
  orgs: [
    { name: '重庆理工大学', no: '12323020301' },
    { name: '重庆理工大学图书馆', no: '12323020301' },
  ],
  loaded:false,
})

export async function loadUser() {
  try {
    const res = await axios.get('/api/user/profile')
    const json = res.data

    if (json.code !== '200') {
      console.warn('用户信息接口失败：', json.msg)
      return
    }

    Object.assign(userStore, json.data)
    userStore.loaded = true
  } catch (err) {
    console.warn('用户信息请求失败：', err.message)
  }
}
