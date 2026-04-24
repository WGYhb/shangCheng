<template>
  <div class="shop-home">
    <!-- 顶部导航栏 -->
    <el-header class="header">
      <div class="header-left">
        <h2 class="logo">精品商城</h2>
      </div>
      <div class="header-right">
        <!-- 未登录状态：显示登录/注册按钮 -->
        <template v-if="!isLoggedIn">
          <el-button text @click="goLogin">登录</el-button>
          <el-button text @click="goRegister">注册</el-button>
        </template>
        
        <!-- 已登录状态：显示用户名 + 购物车，管理员额外显示后台按钮 -->
        <template v-else>
          <span class="username">{{ userName }}</span>
          
          <!-- 管理员专属后台按钮 -->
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
      <el-menu mode="horizontal" background="#fff" @click="handleMenuClick">
        <el-menu-item index="1">首页</el-menu-item>
        <el-menu-item index="2">数码家电</el-menu-item>
        <el-menu-item index="3">服饰穿搭</el-menu-item>
        <el-menu-item index="4">美妆护肤</el-menu-item>
        <el-menu-item index="5">生鲜食品</el-menu-item>
        <el-menu-item index="6">家居百货</el-menu-item>
      </el-menu>
    </div>

    <!-- 轮播图 -->
    <div class="banner">
      <el-carousel height="400px">
        <el-carousel-item v-for="item in bannerList" :key="item.id">
          <div class="banner-item" :style="{ background: item.bgColor }">
            <h2>{{ item.title }}</h2>
            <p>{{ item.desc }}</p>
          </div>
        </el-carousel-item>
      </el-carousel>
    </div>

    <!-- 精品推荐商品 -->
    <div class="container goods-box">
      <div class="goods-header">
        <h3 class="title">精品推荐</h3>
      </div>
      <div class="goods-list">
        <el-card shadow="hover" v-for="item in goodsList" :key="item.id" class="goods-item">
          <div class="goods-img" :style="{ background: item.bgColor }"></div>
          <div class="goods-info">
            <p class="goods-name">{{ item.name }}</p>
            <p class="goods-price" style="width: 200px;">¥{{ item.price }}</p>
            <el-button type="primary" @click="addToCart(item)" style="width: 100px;">加入购物车</el-button>
          </div>
        </el-card>
      </div>
    </div>

    <!-- 底部footer -->
    <el-footer class="footer">
      <p>© 2026 XX商城 版权所有 | 纯前端Vue商城首页演示</p>
    </el-footer>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios'

// ---------- 登录状态相关 ----------
const isLoggedIn = ref(false)      // 是否登录
const userName = ref('')           // 用户姓名
const userRole = ref('')           // 用户角色: 'user' 或 'admin'
const isAdmin = ref(false)         // 是否为管理员

// 初始化：从 sessionStorage 读取登录信息
const initLoginStatus = () => {
  const userInfoStr = sessionStorage.getItem('loginUser')
  if (userInfoStr) {
    try {
      const userInfo = JSON.parse(userInfoStr)
      // 检查是否过期（可选：这里设置24小时有效期）
      const loginTime = userInfo.loginTime || 0
      const now = Date.now()
      const hours24 = 24 * 60 * 60 * 1000
      if (now - loginTime > hours24) {
        // 过期则清除
        sessionStorage.removeItem('loginUser')
        isLoggedIn.value = false
        userName.value = ''
        userRole.value = ''
        isAdmin.value = false
      } else {
        // 有效登录信息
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
  } else {
    isLoggedIn.value = false
    userName.value = ''
    userRole.value = ''
    isAdmin.value = false
  }
}

// 退出登录
const handleLogout = () => {
  sessionStorage.removeItem('loginUser')
  sessionStorage.removeItem('goodCart')
  // 刷新页面重置状态
  window.location.reload()
}

// 跳转登录页
const goLogin = () => {
  window.location.href = '/dl.html'
}

// 跳转注册页
const goRegister = () => {
  window.location.href = '/zc.html'
}

// 购物车按钮（逻辑预留）
const handleCart = () => {
  window.location.href = '/gwc.html'
}

// 后台管理按钮（管理员专用，逻辑预留）
const handleAdmin = () => {
  window.location = '/message.html'
  // 这里后续可添加后台管理逻辑
}

// 页面加载时初始化登录状态
onMounted(() => {
  initLoginStatus()
})

//首页页面导航逻辑
const handleMenuClick = (index) => {
  const indexToType = {
    '1': '首页',
    '2': '数码家电',
    '3': '服饰穿搭',
    '4': '美妆护肤',
    '5': '生鲜食品',
    '6': '家居百货'
  }
  const type = indexToType[index]
  
  if (index === '1') {
    sessionStorage.removeItem('currentCategory'); 
    window.location.href = '#'
    return
  } else {
    sessionStorage.setItem('currentCategory', type)
    window.location.href = '/category.html'// 分类页路径
  }
}

// ---------- 页面静态数据 ----------
// 轮播图数据
const bannerList = ref([
  { id: 1, title: '618狂欢大促', desc: '全场满300减100', bgColor: '#ff4d4f' },
  { id: 2, title: '新品首发', desc: '数码好物限时低价', bgColor: '#409eff' },
  { id: 3, title: '品质生活', desc: '家居好物一站购齐', bgColor: '#67c23a' }
])

// ---------- 商品相关 ----------
const goodsList = ref([])

// 根据 id 生成随机背景色（商品图片占位）
const getBgColor = (id) => {
  const hue = (id * 37) % 360
  return `hsl(${hue}, 70%, 80%)`
}

// 从数据库获取商品列表
const fetchGoods = async () => {
  try {
    const res = await axios.get('http://localhost:1234/goods')
    goodsList.value = res.data
  } catch (error) {
    console.error('获取商品失败', error)
  }
}

// 加入购物车（支持多商品存储）
const addToCart = (item) => {
  // 1. 先读取本地已有的购物车（如果没有，默认空数组）
  let cartList = JSON.parse(sessionStorage.getItem('goodCart')) || []

  // 2. 可选：判断商品是否已在购物车（避免重复添加）
  const isExist = cartList.some(good => good.goodId === item.id)
  if (isExist) {
    alert(`【${item.name}】已在购物车中啦～`);
    return
  }

  // 3. 把当前商品加入数组
  cartList.push({
    goodId: item.id,
    goodName: item.name,
    price: item.price, // 建议补充价格（后续购物车页面要用）
    quantity: 1 // 初始数量为1
  })

  // 4. 把更新后的数组存回 sessionStorage
  sessionStorage.setItem('goodCart', JSON.stringify(cartList))
  
  // 5. 友好提示
  alert(`已将【${item.name}】加入购物车，当前购物车共 ${cartList.length} 件商品`);
}

// 页面加载
onMounted(() => {
  initLoginStatus()
  fetchGoods()
})
</script>

<style scoped>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

.shop-home {
  background-color: #f8f9fa;
  min-height: 100vh;
  font-family: "PingFang SC", "Microsoft YaHei", sans-serif;
}

/* 顶部header */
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
}

.logo:hover {
  transform: scale(1.05);
}

.header-center {
  position: relative;
}

.header-center .el-input {
  --el-input-hover-border-color: #e63946;
  --el-input-focus-border-color: #e63946;
}

.header-center .el-input__wrapper {
  border-radius: 30px;
  padding: 10px 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
}

.header-center .el-input__wrapper:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.12);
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

/* 按钮样式优化 */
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

.el-button:active {
  transform: translateY(0);
}

/* 导航栏 */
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

/* 轮播 */
.banner {
  padding: 15px 60px 0;
  margin-bottom: 30px;
}

.banner .el-carousel {
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.1);
}

.banner-item {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  color: white;
  background: linear-gradient(135deg, var(--el-bg-color) 0%, rgba(0,0,0,0.1) 100%);
  position: relative;
  overflow: hidden;
}

.banner-item::before {
  content: "";
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
  animation: bannerShine 3s infinite;
}

@keyframes bannerShine {
  100% {
    left: 100%;
  }
}

.banner-item h2 {
  font-size: 42px;
  margin-bottom: 15px;
  font-weight: 700;
  text-shadow: 0 2px 10px rgba(0,0,0,0.2);
  transform: translateY(20px);
  opacity: 0;
  animation: bannerTitle 0.8s forwards;
}

.banner-item p {
  font-size: 20px;
  text-shadow: 0 2px 8px rgba(0,0,0,0.2);
  transform: translateY(20px);
  opacity: 0;
  animation: bannerDesc 0.8s 0.3s forwards;
}

@keyframes bannerTitle {
  100% {
    transform: translateY(0);
    opacity: 1;
  }
}

@keyframes bannerDesc {
  100% {
    transform: translateY(0);
    opacity: 1;
  }
}

/* 容器通用 */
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

/* 商品列表 */
.goods-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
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

.goods-info .el-button {
  width: 100%;
  margin-top: 5px;
  font-weight: 500;
}

/* 底部 */
.footer {
  background: #2d3748;
  text-align: center;
  color: #cbd5e0;
  padding: 30px 0;
  margin-top: 60px;
  font-size: 14px;
}

.footer p {
  line-height: 1.8;
}

/* 响应式适配 */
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
  
  .header-center .el-input {
    width: 200px !important;
  }
  
  .logo {
    font-size: 22px;
  }
  
  .nav-category {
    padding: 0 10px;
  }
  
  .banner {
    padding: 10px 20px 0;
  }
  
  .banner .el-carousel {
    height: 200px !important;
  }
  
  .banner-item h2 {
    font-size: 28px;
  }
  
  .banner-item p {
    font-size: 16px;
  }
  
  .goods-list {
    grid-template-columns: 1fr;
  }
}
</style>