<template>
  <div class="category-goods">
    <!-- 顶部导航栏 -->
    <el-header class="header">
      <div class="header-left">
        <h2 class="logo">精品商城</h2>
      </div>
      <div class="header-right">
        <!-- 未登录状态 -->
        <template v-if="!isLoggedIn">
          <el-button text @click="goLogin">登录</el-button>
          <el-button text @click="goRegister">注册</el-button>
        </template>
        <!-- 已登录状态 -->
        <template v-else>
          <span class="username">{{ userName }}</span>
          <el-button v-if="isAdmin" text type="warning" @click="handleAdmin">
            后台管理
          </el-button>
          <el-button text type="primary" @click="handleCart">
            购物车
          </el-button>
          <el-button text type="danger" @click="handleLogout">
            退出
          </el-button>
        </template>
      </div>
    </el-header>

    <!-- 导航分类栏 -->
    <div class="nav-category">
      <el-menu mode="horizontal" background="#fff" :default-active="activeMenuIndex">
        <el-menu-item index="1" @click="goHome">首页</el-menu-item>
        <el-menu-item index="2" @click="goCategory('数码家电')">数码家电</el-menu-item>
        <el-menu-item index="3" @click="goCategory('服饰穿搭')">服饰穿搭</el-menu-item>
        <el-menu-item index="4" @click="goCategory('美妆护肤')">美妆护肤</el-menu-item>
        <el-menu-item index="5" @click="goCategory('生鲜食品')">生鲜食品</el-menu-item>
        <el-menu-item index="6" @click="goCategory('家居百货')">家居百货</el-menu-item>
      </el-menu>
    </div>

    <!-- 分类商品展示 -->
    <div class="container goods-box">
      <div class="goods-header">
        <h3 class="title">{{ currentCategory }} - 商品列表</h3>
      </div>

      <!-- 无商品提示 -->
      <div v-if="goodsList.length === 0" class="empty-tip">
        <el-empty description="暂无该分类的商品"></el-empty>
      </div>

      <!-- 商品列表 -->
      <div v-else class="goods-list">
        <el-card shadow="hover" v-for="item in goodsList" :key="item.id" class="goods-item">
          <div class="goods-img" :style="{ background: getBgColor(item.id) }"></div>
          <div class="goods-info">
            <p class="goods-name">{{ item.name }}</p>
            <p class="goods-price">¥{{ item.price }}</p>
            <el-button type="primary" @click="addToCart(item)">加入购物车</el-button>
          </div>
        </el-card>
      </div>
    </div>

    <!-- 底部footer -->
    <el-footer class="footer">
      <p>© 2026 XX商城 版权所有 | 分类商品页面</p>
    </el-footer>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import axios from 'axios'

// ---------- 登录状态相关 ----------
const isLoggedIn = ref(false)
const userName = ref('')
const userRole = ref('')
const isAdmin = ref(false)

const initLoginStatus = () => {
  const userInfoStr = sessionStorage.getItem('loginUser')
  if (userInfoStr) {
    try {
      const userInfo = JSON.parse(userInfoStr)
      const loginTime = userInfo.loginTime || 0
      const now = Date.now()
      const hours24 = 24 * 60 * 60 * 1000
      if (now - loginTime > hours24) {
        sessionStorage.removeItem('loginUser')
        isLoggedIn.value = false
      } else {
        isLoggedIn.value = true
        userName.value = userInfo.username || '用户'
        userRole.value = userInfo.sf || 'user'
        isAdmin.value = (userInfo.sf === 'admin')
      }
    } catch (e) {
      console.error('解析登录信息失败', e)
      sessionStorage.removeItem('loginUser')
      isLoggedIn.value = false
    }
  }
}

const handleLogout = () => {
  sessionStorage.removeItem('loginUser')
  sessionStorage.removeItem('goodCart')
  window.location.reload()
}

const goLogin = () => (window.location.href = '/dl.html')
const goRegister = () => (window.location.href = '/zc.html')
const handleCart = () => (window.location.href = '/gwc.html')
const handleAdmin = () => (window.location.href = '/message.html')

// ---------- 分类商品相关 ----------
const currentCategory = ref('数码家电') // 默认分类
const goodsList = ref([])

// 匹配导航索引（用于高亮当前分类）
const activeMenuIndex = computed(() => {
  const categoryMap = {
    '数码家电': '2',
    '服饰穿搭': '3',
    '美妆护肤': '4',
    '生鲜食品': '5',
    '家居百货': '6'
  }
  return categoryMap[currentCategory.value] || '1'
})

// 商品图片背景色（复用）
const getBgColor = (id) => {
  const hue = (id * 37) % 360
  return `hsl(${hue}, 70%, 80%)`
}

// 跳转首页
const goHome = () => {
  window.location.href = '/index.html'
}

// 跳转分类
const goCategory = (type) => {
  sessionStorage.setItem('currentCategory', type) // 存分类标识
  window.location.href = '/category.html'
}

// 根据分类查商品
const fetchCategoryGoods = async (type) => {
  try {
    const res = await axios.get('http://localhost:1234/goods/type', {
      params: { type }
    })
    goodsList.value = res.data
    currentCategory.value = type
  } catch (error) {
    console.error('获取分类商品失败', error)
    goodsList.value = []
  }
}

// 加入购物车
const addToCart = (item) => {
  let cartList = JSON.parse(sessionStorage.getItem('goodCart')) || []
  const isExist = cartList.some(good => good.goodId === item.id)
  if (isExist) {
    alert(`【${item.name}】已在购物车中啦～`);
    return
  }
  cartList.push({
    goodId: item.id,
    goodName: item.name,
    price: item.price,
    quantity: 1
  })
  sessionStorage.setItem('goodCart', JSON.stringify(cartList))
  alert(`已将【${item.name}】加入购物车，共 ${cartList.length} 件商品`);
}

// 页面初始化
onMounted(() => {
  initLoginStatus()
  // 原生读取分类标识
  const storedType = sessionStorage.getItem('currentCategory')
  if (storedType) {
    fetchCategoryGoods(storedType)
  } else {
    fetchCategoryGoods('数码家电') // 默认查数码家电
  }
})
</script>

<style scoped>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

.category-goods {
  background-color: #f8f9fa;
  min-height: 100vh;
  font-family: "PingFang SC", "Microsoft YaHei", sans-serif;
}

.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #ffffff;
  height: 80px;
  padding: 0 60px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
  position: sticky;
  top: 0;
  z-index: 100;
}

.logo {
  color: #e63946;
  font-size: 26px;
  font-weight: 700;
  letter-spacing: 1px;
  transition: all 0.3s ease;
  text-align: center;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 20px;
}

.username {
  font-size: 15px;
  color: #2d3748;
  font-weight: 500;
  padding: 5px 10px;
  border-radius: 20px;
  transition: all 0.3s ease;
}

.username:hover {
  background-color: #e9ecef;
}

.el-button {
  --el-button-primary-color: #e63946;
  --el-button-primary-hover-color: #d62828;
  --el-button-primary-active-color: #c71f1f;
  --el-button-warning-color: #f77f00;
  --el-button-warning-hover-color: #e76f00;
  --el-button-danger-color: #7209b7;
  --el-button-danger-hover-color: #6207a2;
  border-radius: 20px !important;
  padding: 8px 18px !important;
  transition: all 0.3s ease !important;
}

.el-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
}

.nav-category {
  background: #ffffff;
  padding: 0 60px;
  margin: 0 auto;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.03);
}

.nav-category .el-menu {
  --el-menu-text-color: #2d3748;
  --el-menu-active-text-color: #e63946;
  --el-menu-hover-text-color: #e63946;
  --el-menu-item-height: 60px;
  border-bottom: none;
  justify-content: center;
}

.nav-category .el-menu-item {
  font-size: 16px;
  font-weight: 500;
  margin: 0 15px;
  position: relative;
  transition: all 0.3s ease;
}

.nav-category .el-menu-item::after {
  content: "";
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 0;
  height: 3px;
  background-color: #e63946;
  transition: all 0.3s ease;
}

.nav-category .el-menu-item:hover::after,
.nav-category .el-menu-item.is-active::after {
  width: 80%;
}

.container {
  width: 1200px;
  margin: 0 auto 40px;
  padding: 0 20px;
}

.title {
  font-size: 24px;
  font-weight: 600;
  margin-bottom: 25px;
  border-left: 5px solid #e63946;
  padding-left: 15px;
  color: #2d3748;
  position: relative;
}

.title::after {
  content: "";
  position: absolute;
  left: 15px;
  bottom: -8px;
  width: 60px;
  height: 2px;
  background-color: #e63946;
  border-radius: 1px;
}

.empty-tip {
  text-align: center;
  padding: 50px 0;
}

.goods-list {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 25px;
}

.goods-item {
  overflow: hidden;
  border-radius: 12px;
  transition: all 0.4s ease;
  border: none;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
}

.goods-item:hover {
  transform: translateY(-8px);
  box-shadow: 0 15px 30px rgba(0, 0, 0, 0.1);
}

.goods-img {
  width: 100%;
  height: 200px;
  border-radius: 8px 8px 0 0;
  margin-bottom: 15px;
  transition: all 0.5s ease;
}

.goods-item:hover .goods-img {
  transform: scale(1.05);
}

.goods-info {
  padding: 0 15px 20px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.goods-name {
  font-size: 16px;
  color: #2d3748;
  font-weight: 500;
  line-height: 1.4;
  height: 45px;
  overflow: hidden;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}

.goods-price {
  color: #e63946;
  font-size: 22px;
  font-weight: 700;
  letter-spacing: 1px;
}

.footer {
  background: #2d3748;
  text-align: center;
  color: #cbd5e0;
  padding: 30px 0;
  margin-top: 60px;
  font-size: 14px;
}

@media (max-width: 1200px) {
  .container {
    width: 100%;
  }
  .goods-list {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .header {
    padding: 0 20px;
    height: 70px;
  }
  .logo {
    font-size: 22px;
  }
  .nav-category {
    padding: 0 10px;
  }
  .goods-list {
    grid-template-columns: 1fr;
  }
}
</style>