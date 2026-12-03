import { createRouter, createWebHashHistory } from 'vue-router'

import { appStore } from '@/stores/language.js'
import { I18N } from '@/directory/directory.js'

import AccountLayout from '@/views/account/AccountLayout.vue'
import Profile from '@/views/account/Profile.vue'
import Head from '@/views/account/Head.vue'
import Password from '@/views/account/Password.vue'
import Forget from '@/views/account/Forget.vue'
import Delete from '@/views/account/Delete.vue'
import Language from '@/views/account/Language.vue'
import Home from "@/views/home.vue";
import Common from "@/views/common.vue";
import Contact from "@/views/contact.vue";
import App from "@/views/app.vue";
import Course from "@/views/course.vue";
import Major from "@/views/major.vue";
import Note from "@/views/note.vue";
import Message from "@/views/message.vue";
import Group from "@/views/group.vue";
import Cloud from "@/views/cloud.vue";

const routes = [
  { path: '/', redirect: '/home' },

  { path: '/home', name: 'home', component: Home, meta: { titleKey: 'nav.home', color: '#f56c6c' } },
  { path: '/common', component:Common, meta: { titleKey: 'nav.common', color: '#fadb14' } },
  { path: '/app', component:App , meta: { titleKey: 'nav.app', color: '#409eff' } },
  { path: '/course', component:Course, meta: { titleKey: 'nav.course', color: '#67c23a' } },
  { path: '/major', component: Major, meta: { titleKey: 'nav.major', color: '#adff2f' } },
  { path: '/note', component: Note, meta: { titleKey: 'nav.note', color: '#696969' } },
  { path: '/message', component: Message, meta: { titleKey: 'nav.message', color: '#bc8f8f' } },
  { path: '/group', component: Group, meta: { titleKey: 'nav.group', color: '#4169e1' } },
  { path: '/cloud', component: Cloud, meta: { titleKey: 'nav.cloud', color: '#8b4513' } },
  { path: '/contact', component: Contact, meta: { titleKey: 'nav.contact', color: '#8b4513' } },


  {
    path: '/account',
    component: AccountLayout,
    redirect: '/account/profile',
    meta: { titleKey: 'account.title' },
    children: [
      { path: 'profile', component: Profile, meta: { titleKey: 'account.profile' } },
      { path: 'avatar', component: Head, meta: { titleKey: 'account.avatar' } },
      { path: 'password', component: Password, meta: { titleKey: 'account.password' } },
      { path: 'forget', component: Forget, meta: { titleKey: 'password.forget' } },
      { path: 'delete', component: Delete, meta: { titleKey: 'account.delete' } },
      { path: 'language', component: Language, meta: { titleKey: 'account.language' } },
    ],
  },

  { path: '/:pathMatch(.*)*', redirect: '/home' },
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
})

export function applyRouteTitle(route) {
  const dict = I18N[appStore.locale] || I18N.zh
  const title = dict[route.meta && route.meta.titleKey]
  document.title = title ? title + ' - 校园服务平台' : '校园服务平台'
}

router.afterEach((to) => applyRouteTitle(to))

export default router
