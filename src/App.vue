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
        <el-button text @click="dl">登录</el-button>
        <el-button text @click="zc">注册</el-button>
        <el-button text @click="ht" v-if="ht === true">后台</el-button>
        <el-icon><ShoppingCart /></el-icon>
        <span>购物车</span>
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

    <!-- 热门分类 -->
    <div class="container category-box">
      <h3 class="title">热门分类</h3>
      <div class="category-list">
        <div class="category-item" v-for="item in categoryList" :key="item.id">
          <div class="category-icon" :style="{ background: item.color }">
            <el-icon :size="24"><component :is="item.icon" /></el-icon>
          </div>
          <p>{{ item.name }}</p>
        </div>
      </div>
    </div>

    <!-- 精品推荐商品 -->
    <div class="container goods-box">
      <div class="goods-header">
        <h3 class="title">精品推荐</h3>
        <el-button text>查看更多 ></el-button>
      </div>
      <div class="goods-list">
        <el-card shadow="hover" v-for="item in goodsList" :key="item.id" class="goods-item">
          <div class="goods-img" :style="{ background: item.bgColor }"></div>
          <div class="goods-info">
            <p class="goods-name">{{ item.name }}</p>
            <p class="goods-price">¥{{ item.price }}</p>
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
import { ref } from 'vue'
let isdl = false

// 首页页面加载时，读取登录session
window.onload = function() {
  // 从session取出登录用户信息
  const userInfo = sessionStorage.getItem('loginUser')
  if(userInfo) {
    // 解析json对象
    const user = JSON.parse(userInfo)
    console.log('首页拿到登录用户信息', user)
    // user.sf 就是你登录页传过来的 user/admin
    // 首页顶部显示【已登录/用户名】就用这个数据
  }
}

// 轮播图数据
const bannerList = ref([
  { id: 1, title: '618狂欢大促', desc: '全场满300减100', bgColor: '#ff4d4f' },
  { id: 2, title: '新品首发', desc: '数码好物限时低价', bgColor: '#409eff' },
  { id: 3, title: '品质生活', desc: '家居好物一站购齐', bgColor: '#67c23a' }
])

const dl = () => {
  if(isdl === false) {
    window.location = '/dl.html'
  }
}

const zc = () => {
  window.location = '/zc.html'
}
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
  gap: 10px;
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