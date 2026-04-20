<template>
  <h1>用户注册</h1>
  <el-form label-width="auto" style="max-width: 600px">
    <el-form-item label="姓名">
      <el-input v-model="userName" style="width: 600px;"></el-input>
    </el-form-item>
    <br>
    <el-form-item label="密码">
      <el-input v-model="passWord" style="width: 600px;" type="password"></el-input>
    </el-form-item>
    <br>
    <el-form-item>
      <div class="btn">
        <el-button type="primary" @click="zc" style="width: 100px;">
          注册
        </el-button>
        <el-buttou @click="reset" type="danger" style="width: 100px;">
          重置
        </el-buttou>
        <el-button type="success" @click="dl" style="width: 100px;">
          登陆
        </el-button>
      </div>
    </el-form-item>
  </el-form>
</template>

<script setup>
import axios from 'axios'
import { ref } from 'vue'
const userName = ref('')
const passWord = ref('')
const dl = () => {
  window.location = '/index.html'
}
const reset = () => {
  userName.value = ''
  passWord.value = ''
}
const zc = () => {
  axios.post('http://127.0.0.1:1234/add', {
    userName: userName.value,
    passWord: passWord.value
  })
  .then(res => {
    alert(res.data.msg)
  })
}
</script>

<style scoped>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}
.btn {
  margin-top: 10px;
  width: 600px;
  display: flex;
  justify-content: space-around;
}
</style>