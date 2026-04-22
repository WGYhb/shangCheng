<template>
  <div class="goods-page">
    <h2>商品管理列表</h2>

    <!-- 搜索 + 新增 -->
    <div style="margin-bottom:15px">
      <el-input 
        v-model="searchText" 
        placeholder="搜索商品名称" 
        style="width:250px;margin-right:10px"
        @keyup.enter="searchGoods"
      />
      <el-button type="primary" @click="openAddDialog">新增商品</el-button>
      <el-button type="default" @click="searchGoods">搜索</el-button>
    </div>

    <!-- 商品表格 -->
    <el-table :data="filterGoodsList" border style="width:100%">
      <el-table-column prop="id" label="商品ID" width="80" />
      <el-table-column prop="name" label="商品名称" min-width="200" />
      <el-table-column prop="price" label="价格(元)" width="100" />
      <el-table-column prop="quantity" label="库存数量" width="100" />
      <el-table-column prop="type" label="商品类型" width="120" />
      <el-table-column label="操作" width="180">
        <template #default="scope">
          <el-button type="success" size="small" @click="openEditDialog(scope.row)">编辑</el-button>
          <el-button type="danger" size="small" @click="delGoods(scope.row.id)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>

    <!-- 新增/编辑商品弹窗 -->
    <el-dialog v-model="dialogVisible" title="商品信息">
      <el-form label-width="80px" :model="form">
        <el-form-item label="商品名称">
          <el-input v-model="form.name" placeholder="请输入商品名称" />
        </el-form-item>
        <el-form-item label="商品价格">
          <el-input v-model.number="form.price" type="number" placeholder="请输入数字" />
        </el-form-item>
        <el-form-item label="库存数量">
          <el-input v-model.number="form.quantity" type="number" placeholder="请输入数字" />
        </el-form-item>
        <el-form-item label="商品类型">
          <el-input v-model="form.type" placeholder="如：食品、电器等" />
        </el-form-item>
      </el-form>

      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="saveGoods">确认保存</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import axios from 'axios'
import { ElMessage, ElMessageBox } from 'element-plus'

// 原始商品列表
const goodsList = ref([])
// 弹窗显隐
const dialogVisible = ref(false)
// 表单数据
const form = ref({ id: 0, name: '', price: 0, quantity: 0, type: '' })
// 搜索文本
const searchText = ref('')

// 页面加载获取商品列表
onMounted(() => {
  getGoodsList()
})

// 1. 获取所有商品列表
const getGoodsList = async () => {
  try {
    const res = await axios.get('http://127.0.0.1:1234/goods/list')
    goodsList.value = res.data
  } catch (err) {
    ElMessage.error('获取商品列表失败：' + err.message)
  }
}

// 2. 打开新增商品弹窗
const openAddDialog = () => {
  form.value = { id: 0, name: '', price: 0, quantity: 0, type: '' }
  dialogVisible.value = true
}

// 3. 打开编辑商品弹窗
const openEditDialog = (row) => {
  form.value = { ...row }
  dialogVisible.value = true
}

// 4. 保存商品（新增/编辑通用）
const saveGoods = async () => {
  if (!form.value.name || !form.value.price || !form.value.quantity) {
    return ElMessage.warning('名称、价格、库存不能为空')
  }
  try {
    if (form.value.id === 0) {
      // 新增商品
      await axios.post('http://127.0.0.1:1234/goods/add', form.value)
      ElMessage.success('新增商品成功')
    } else {
      // 编辑商品
      await axios.post('http://127.0.0.1:1234/goods/update', form.value)
      ElMessage.success('修改商品成功')
    }
    dialogVisible.value = false
    getGoodsList() // 刷新列表
  } catch (err) {
    ElMessage.error('保存失败：' + err.message)
  }
}

// 5. 删除商品
const delGoods = async (id) => {
  try {
    await ElMessageBox.confirm('确定要删除该商品吗？')
    await axios.post('http://127.0.0.1:1234/goods/delete', { id })
    ElMessage.success('删除商品成功')
    getGoodsList() // 刷新列表
  } catch (err) {
    if (err !== 'cancel') { // 排除取消弹窗的错误
      ElMessage.error('删除失败：' + err.message)
    }
  }
}

// 6. 搜索商品（触发过滤）
const searchGoods = () => {}

// 7. 计算属性：过滤商品列表
const filterGoodsList = computed(() => {
  if (!searchText.value.trim()) {
    return goodsList.value
  }
  // 按商品名称模糊搜索（不区分大小写）
  return goodsList.value.filter(item => 
    item.name.toLowerCase().includes(searchText.value.trim().toLowerCase())
  )
})
</script>

<style scoped>
.goods-page {
  padding: 20px;
}
</style>