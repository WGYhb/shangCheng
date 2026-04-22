<template>
  <h1>用户登陆</h1>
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
        <el-button type="primary" @click="dl" style="width: 100px;">
          登陆
        </el-button>
        <el-buttou @click="reset" type="danger" style="width: 100px;">
          重置
        </el-buttou>
        <el-button type="success" @click="zc" style="width: 100px;">
          注册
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
const dl = async () => {
  await axios.post('http://127.0.0.1:1234/login', {
    username: userName.value,
    password: passWord.value
  })
    .then(res => {
      console.log(res.data.msg)
      if (res.data.success === true) {
        sessionStorage.setItem('loginUser', JSON.stringify({
          sf: res.data.sf,       // 用户身份 user/admin
          msg: res.data.msg,
          loginTime: new Date().getTime(),
          username: res.data.username
        }))
        window.location = '/index.html'
      } else {
        alert(res.data.msg)
      }
    })
}
const reset = () => {
  userName.value = ''
  passWord.value = ''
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

.btn {
  margin-top: 10px;
  width: 600px;
  display: flex;
  justify-content: space-around;
}
</style>