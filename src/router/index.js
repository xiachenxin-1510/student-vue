import { createRouter, createWebHistory } from 'vue-router'
import Login from '../views/Login.vue'
import StudentManage from '../views/StudentManage.vue'

const routes = [
  { path: '/login', name: 'Login', component: Login },
  { path: '/', name: 'StudentManage', component: StudentManage, meta: { requiresAuth: true } }
]

const router = createRouter({ history: createWebHistory(), routes })

router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('token')
  if (to.meta.requiresAuth && !token) { next('/login'); return; }
  if (to.path === '/login' && token) { next('/'); return; }
  next()
})

export default router