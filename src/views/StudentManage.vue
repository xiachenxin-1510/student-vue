<template>
  <div class="student-manage">
    <div class="toolbar">
      <el-input v-model="keyword" placeholder="搜索姓名/学号" style="width: 200px; margin-right: 10px;" @keyup.enter="handleSearch" />
      <el-button type="primary" @click="handleSearch">搜索</el-button>
      <el-button type="success" @click="handleAdd" v-if="isAdmin">添加学生</el-button>
    </div>

    <el-table :data="tableData" border stripe style="width: 100%; margin-top: 20px;">
      <el-table-column prop="id" label="ID" width="60" />
      <el-table-column prop="name" label="姓名" />
      <el-table-column prop="studentNo" label="学号" />
      <el-table-column prop="gender" label="性别" width="60" />
      <el-table-column prop="age" label="年龄" width="60" />
      <el-table-column prop="major" label="专业" />
      <el-table-column prop="className" label="班级" />
      <el-table-column prop="phone" label="电话" />
      <el-table-column prop="email" label="邮箱" />
      <el-table-column label="操作" width="180" v-if="isAdmin">
        <template #default="{ row }">
          <el-button type="primary" size="small" @click="handleEdit(row)">编辑</el-button>
          <el-button type="danger" size="small" @click="handleDelete(row)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>

    <el-pagination v-model:current-page="current" v-model:page-size="size" :total="total" 
      layout="total, prev, pager, next" style="margin-top: 20px; justify-content: center;" @current-change="loadData" />

    <el-dialog v-model="dialogVisible" :title="isEdit ? '编辑学生' : '添加学生'" width="500px">
      <el-form :model="form" label-width="80px">
        <el-form-item label="姓名"><el-input v-model="form.name" /></el-form-item>
        <el-form-item label="学号"><el-input v-model="form.studentNo" /></el-form-item>
        <el-form-item label="性别"><el-input v-model="form.gender" /></el-form-item>
        <el-form-item label="年龄"><el-input-number v-model="form.age" :min="1" :max="100" /></el-form-item>
        <el-form-item label="专业"><el-input v-model="form.major" /></el-form-item>
        <el-form-item label="班级"><el-input v-model="form.className" /></el-form-item>
        <el-form-item label="电话"><el-input v-model="form.phone" /></el-form-item>
        <el-form-item label="邮箱"><el-input v-model="form.email" /></el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSave">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { getStudentList, addStudent, updateStudent, deleteStudent, searchStudent } from '../api/student'

const tableData = ref([])
const current = ref(1)
const size = ref(10)
const total = ref(0)
const keyword = ref('')
const dialogVisible = ref(false)
const isEdit = ref(false)
const form = ref({ id: null, name: '', studentNo: '', gender: '', age: 0, major: '', className: '', phone: '', email: '' })

const isAdmin = computed(() => localStorage.getItem('role') === 'admin')

const loadData = async () => {
  try {
    const res = await getStudentList()
    tableData.value = res.data
    total.value = res.data.length
  } catch (e) { ElMessage.error('加载失败') }
}

const handleSearch = async () => {
  if (!keyword.value) { loadData(); return; }
  try {
    const res = await searchStudent(keyword.value)
    tableData.value = res.data
    total.value = res.data.length
  } catch (e) { ElMessage.error('搜索失败') }
}

const handleAdd = () => { isEdit.value = false; form.value = { id: null, name: '', studentNo: '', gender: '', age: 0, major: '', className: '', phone: '', email: '' }; dialogVisible.value = true }

const handleEdit = (row) => { isEdit.value = true; form.value = { ...row }; dialogVisible.value = true }

const handleSave = async () => {
  try {
    if (isEdit.value) {
      await updateStudent(form.value)
      ElMessage.success('修改成功')
    } else {
      await addStudent(form.value)
      ElMessage.success('添加成功')
    }
    dialogVisible.value = false
    loadData()
  } catch (e) { ElMessage.error('操作失败') }
}

const handleDelete = async (row) => {
  await ElMessageBox.confirm('确定删除该学生？', '提示', { type: 'warning' })
  try {
    await deleteStudent(row.id)
    ElMessage.success('删除成功')
    loadData()
  } catch (e) { ElMessage.error('删除失败') }
}

onMounted(() => { loadData() })
</script>

<style scoped>
.student-manage { padding: 20px; }
.toolbar { display: flex; align-items: center; }
</style>