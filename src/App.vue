<template>
  <div v-if="isLoggedIn" class="app-container">
    <el-container>
      <el-header class="header">
        <div class="header-left"><h2>学生信息管理系统</h2></div>
        <div class="header-right">
          <span>欢迎，{{ username }} ({{ role }})</span>
          <el-button type="danger" size="small" @click="handleLogout">退出</el-button>
        </div>
      </el-header>
      <el-container>
        <el-aside width="200px" class="sidebar">
          <el-menu :default-active="activeMenu" router class="el-menu-vertical">
            <el-menu-item index="/"><span>学生管理</span></el-menu-item>
          </el-menu>
        </el-aside>
        <el-main><router-view /></el-main>
      </el-container>
    </el-container>
  </div>
  <router-view v-else />
</template>

<script setup>
import { computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { ElMessageBox } from 'element-plus'

const router = useRouter()
const route = useRoute()
const username = computed(() => JSON.parse(localStorage.getItem('user') || '{}').username || '')
const role = computed(() => localStorage.getItem('role') || '')
const isLoggedIn = computed(() => !!localStorage.getItem('token'))
const activeMenu = computed(() => route.path)

const handleLogout = async () => {
  await ElMessageBox.confirm('确定退出？', '提示', { type: 'warning' })
  localStorage.clear()
  router.push('/login')
}
</script>

<style>
* { margin: 0; padding: 0; box-sizing: border-box; }
.app-container { height: 100vh; }
.header { display: flex; justify-content: space-between; align-items: center; background: #409eff; color: white; padding: 0 20px; }
.header h2 { margin: 0; }
.header-right { display: flex; align-items: center; gap: 15px; }
.sidebar { background: #f5f5f5; }
.el-menu-vertical { border-right: none; }
</style>