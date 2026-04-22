<template>
  <div class="cart-page">
    <h2>购物车列表</h2>

    <!-- 返回首页 + 批量购买 -->
    <div style="margin-bottom:15px">
      <el-button type="default" @click="goHome">返回首页</el-button>
      <el-button 
        type="primary" 
        @click="batchBuy" 
        :disabled="filterCartList.length === 0"
        style="margin-left:10px"
      >
        批量购买
      </el-button>
    </div>

    <!-- 购物车表格 -->
    <el-table :data="filterCartList" border style="width:100%" :key="cartKey">
      <el-table-column prop="id" label="商品ID" width="80" />
      <el-table-column prop="goodsName" label="商品名称" min-width="150" />
      <el-table-column prop="price" label="单价(元)" width="120">
        <template #default="scope">
          ¥ {{ formatPrice(scope.row.price) }}
        </template>
      </el-table-column>
      <el-table-column label="数量" width="120">
        <template #default="scope">
          <!-- 修复：确保v-model绑定正确，显示数字 -->
          <el-input-number 
            v-model="scope.row.count" 
            :min="1" 
            :max="99" 
            @change="handleCountChange"
            style="width:100%"
          />
        </template>
      </el-table-column>
      <el-table-column label="小计(元)" width="120">
        <template #default="scope">
          ¥ {{ formatPrice(scope.row.price * scope.row.count) }}
        </template>
      </el-table-column>
      <el-table-column label="操作" width="180">
        <template #default="scope">
          <el-button type="success" size="small" @click="buySingle(scope.row)">立即购买</el-button>
          <el-button type="danger" size="small" @click="delCartItem(scope.row.id)">移除</el-button>
        </template>
      </el-table-column>
    </el-table>

    <!-- 合计金额 -->
    <div style="margin-top:15px; text-align: right; font-size:16px">
      <span>合计金额：</span>
      <span style="color: red; font-weight: bold;">
        ¥ {{ formatPrice(totalAmount) }}
      </span>
    </div>

    <!-- 空购物车提示 -->
    <div v-if="filterCartList.length === 0" style="text-align:center; padding:50px; color:#999">
      购物车空空如也～<el-button type="text" @click="goHome">去首页逛逛</el-button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'

const cartList = ref([]) 
const cartKey = ref(0) // 用于强制刷新表格

// 页面加载读取购物车
onMounted(() => {
  getCartList()
})

// 通用价格格式化
const formatPrice = (price) => {
  const num = Number(price) || 0
  return num.toFixed(2)
}

// 1. 获取购物车列表
const getCartList = () => {
  try {
    const localCart = JSON.parse(sessionStorage.getItem('goodCart')) || []
    cartList.value = localCart.map(item => ({
      id: item.goodId || 0,
      goodsName: item.goodName || '未知商品',
      price: Number(item.price) || 0,
      count: Number(item.quantity) || 1 // 确保数量初始值为1
    }))
    cartKey.value++ // 刷新表格
  } catch (error) {
    ElMessage.error('获取购物车数据失败')
    console.error(error)
  }
}

// 2. 返回首页
const goHome = () => {
  window.location.href = './index.html' 
  ElMessage.info('返回首页成功')
}

// 3. 单个商品购买
const buySingle = async (row) => {
  try {
    await ElMessageBox.confirm(
      `确定购买【${row.goodsName}】× ${row.count} 件吗？`,
      '购买确认',
      { confirmButtonText: '确定', cancelButtonText: '取消', type: 'info' }
    )
    ElMessage.success(`购买【${row.goodsName}】成功！`)
    cartList.value = cartList.value.filter(item => item.id !== row.id)
    updateCartStorage()
  } catch (error) {
    if (error !== 'cancel') ElMessage.error('购买失败，请重试')
  }
}

// 4. 批量购买
const batchBuy = async () => {
  // 先获取计算属性的最新值，再取length
  const currentCartList = filterCartList.value; 
  if (currentCartList.length === 0) {
    ElMessage.warning('购物车为空，无法购买')
    return
  }
  try {
    await ElMessageBox.confirm(
      // 改用 currentCartList.length 而非 filterCartList.length
      `确定购买全部 ${currentCartList.length} 件商品吗？`,
      '批量购买确认',
      { confirmButtonText: '确定', cancelButtonText: '取消', type: 'info' }
    )
    ElMessage.success('批量购买成功！')
    cartList.value = []
    sessionStorage.removeItem('goodCart')
  } catch (error) {
    if (error !== 'cancel') ElMessage.error('批量购买失败，请重试')
  }
}

// 5. 移除商品
const delCartItem = async (id) => {
  try {
    await ElMessageBox.confirm('确定移除该商品吗？', '移除确认')
    cartList.value = cartList.value.filter(item => item.id !== id)
    updateCartStorage()
    ElMessage.success('移除成功')
  } catch (error) {
    if (error !== 'cancel') ElMessage.error('移除失败，请重试')
  }
}

// 6. 数量修改（实时更新金额+存储）
const handleCountChange = () => {
  updateCartStorage()
  cartKey.value++ // 强制刷新表格，确保金额实时更新
  ElMessage.success('数量更新成功')
}

// 7. 同步购物车到本地存储
const updateCartStorage = () => {
  const storageData = cartList.value.map(item => ({
    goodId: item.id,
    goodName: item.goodsName,
    price: item.price,
    quantity: item.count
  }))
  sessionStorage.setItem('goodCart', JSON.stringify(storageData))
}

// 8. 过滤后的列表
const filterCartList = computed(() => {
  return cartList.value
})

// 9. 合计金额（实时计算）
const totalAmount = computed(() => {
  return filterCartList.value.reduce((sum, item) => {
    const price = Number(item.price) || 0
    const count = Number(item.count) || 1
    return sum + price * count
  }, 0)
})
</script>

<style scoped>
.cart-page {
  padding: 20px;
}
/* 优化input-number样式，确保数字显示完整 */
:deep(.el-input-number) {
  width: 100%;
}
:deep(.el-input-number__input) {
  text-align: center;
}
</style>