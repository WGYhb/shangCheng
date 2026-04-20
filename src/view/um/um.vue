<template>
  <div class="home-page">
    <h2>用户管理列表</h2>

    <!-- 搜索 + 新增 -->
    <div style="margin-bottom:15px">
      <!-- 添加回车事件 @keyup.enter="searchUser" -->
      <el-input 
        v-model="searchText" 
        placeholder="搜索用户名" 
        style="width:250px;margin-right:10px"
        @keyup.enter="searchUser"
      />
      <el-button type="primary" @click="openAddDialog">新增用户</el-button>
      <!-- 可选：添加搜索按钮 -->
      <el-button type="default" @click="searchUser">搜索</el-button>
    </div>

    <!-- 表格 -->
    <el-table :data="filterUserList" border style="width:100%">
      <el-table-column prop="id" label="ID" />
      <el-table-column prop="username" label="用户名" />
      <el-table-column prop="password" label="密码" />
      <el-table-column label="操作">
        <template #default="scope">
          <el-button type="success" size="small" @click="openEditDialog(scope.row)">编辑</el-button>
          <el-button type="danger" size="small" @click="delUser(scope.row.id)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>

    <!-- 新增/编辑 弹窗 -->
    <el-dialog v-model="dialogVisible" title="用户信息">
      <el-form label-width="80px">
        <el-form-item label="用户名">
          <el-input v-model="form.username" />
        </el-form-item>
        <el-form-item label="密码">
          <el-input v-model="form.password" />
        </el-form-item>
      </el-form>

      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="saveUser">确认保存</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import axios from 'axios'
import { ElMessage, ElMessageBox } from 'element-plus'

const userList = ref([])         // 原始表格数据
const dialogVisible = ref(false) // 弹窗显示
const form = ref({ id: 0, username: '', password: '' })
const searchText = ref('')

// 页面加载 → 获取列表
onMounted(() => {
  getUserList()
})

// 1. 获取列表
const getUserList = async () => {
  const res = await axios.get('http://127.0.0.1:1234/list')
  userList.value = res.data
}

// 2. 打开新增弹窗
const openAddDialog = () => {
  form.value = { id: 0, username: '', password: '' }
  dialogVisible.value = true
}

// 3. 打开编辑弹窗
const openEditDialog = (row) => {
  form.value = { ...row }
  dialogVisible.value = true
}

// 4. 保存（新增/修改通用）
const saveUser = async () => {
  if (form.value.id === 0) {
    await axios.post('http://127.0.0.1:1234/add', form.value)
    ElMessage.success('新增成功')
  } else {
    await axios.post('http://127.0.0.1:1234/update', form.value)
    ElMessage.success('修改成功')
  }
  dialogVisible.value = false
  getUserList()
}

// 5. 删除
const delUser = async (id) => {
  await ElMessageBox.confirm('确定要删除吗？')
  await axios.post('http://127.0.0.1:1234/delete', { id })
  ElMessage.success('删除成功')
  getUserList()
}

// 6. 搜索用户（回车触发）
const searchUser = () => {
  // 触发过滤逻辑，这里主要是触发computed重新计算
  // 也可以在这里添加防抖处理，避免频繁搜索
}

// 7. 计算属性：根据搜索文本过滤用户列表
const filterUserList = computed(() => {
  // 如果搜索文本为空，返回全部数据
  if (!searchText.value.trim()) {
    return userList.value
  }
  // 过滤包含搜索文本的用户名（不区分大小写）
  return userList.value.filter(item => 
    item.userName.toLowerCase().includes(searchText.value.trim().toLowerCase())
  )
})
</script>

<style scoped>
.home-page {
  padding: 20px;
}
</style>