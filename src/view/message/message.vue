<template>
    <div class="btn">
        <div @click="um">
            用户管理
        </div>
        <div @click="gm">
            商品管理
        </div>
    </div>
</template>

<script setup>
const um = () => {
    window.location = '/userMessage.html'
}

const gm = () => {
    window.location = '/goodMessage.html'
}
</script>

<style scoped>
    * {
        margin: 0;
        padding: 0;
        box-sizing: border-box;
    }

    .btn {
        width: 1000px;
        height: 1000px;
        margin: 0 auto;
    }

    .um, .gm {
        width: 400px;
        height: 400px;
        margin: 0 auto;
    }
</style>