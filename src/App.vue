<template>
  <div class="shop-home">
    <!-- 顶部导航栏 -->
    <el-header class="header">
      <div class="header-left">
        <h2 class="logo">精品商城</h2>
      </div>
      <div class="header-center">
        <el-input placeholder="请输入商品名称搜索" style="width: 400px" clearable />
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
      <el-menu mode="horizontal" background="#fff">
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
  console.log('打开购物车')
  // 这里后续可添加购物车逻辑
  alert('购物车功能开发中')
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

// 加入购物车（简单提示）
const addToCart = (item) => {
  console.log(item)
  alert(`已将 ${item.name} 加入购物车`)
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
  background-color: #f5f5f5;
  min-height: 100vh;
}
/* 顶部header */
.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #fff;
  height: 70px;
  padding: 0 50px;
}
.logo {
  color: #ff4d4f;
  font-size: 22px;
}
.header-right {
  display: flex;
  align-items: center;
  gap: 15px;
}
.username {
  font-size: 14px;
  color: #333;
  font-weight: 500;
  margin-right: 5px;
}
/* 导航栏 */
.nav-category {
  background: #fff;
  padding: 0 50px;
  width: 900px;
  display: flex;
  justify-content: space-around;
  margin: 0 auto;
}

.nav-category ul {
  width: 900px;
}

.nav-category ul li {
  width: 100px;
}
/* 轮播 */
.banner {
  padding: 0 50px;
  margin-top: 10px;
}
.banner-item {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  color: white;
}
.banner-item h2 {
  font-size: 36px;
  margin-bottom: 10px;
}
/* 容器通用 */
.container {
  width: 1200px;
  margin: 30px auto;
}
.title {
  font-size: 20px;
  margin-bottom: 20px;
  border-left: 4px solid #ff4d4f;
  padding-left: 10px;
}
/* 分类列表 */
.category-list {
  display: flex;
  gap: 30px;
}
.category-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
}
.category-icon {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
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
  gap: 20px;
}
.goods-item {
  overflow: hidden;
}
.goods-img {
  width: 100%;
  height: 180px;
  border-radius: 4px;
  margin-bottom: 10px;
}
.goods-name {
  font-size: 14px;
  color: #333;
  margin-bottom: 8px;
}
.goods-price {
  color: #ff4d4f;
  font-size: 18px;
  font-weight: bold;
}
/* 底部 */
.footer {
  background: #fff;
  text-align: center;
  color: #999;
  margin-top: 50px;
}
</style>