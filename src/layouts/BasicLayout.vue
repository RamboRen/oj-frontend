<script setup lang="ts">
import NavBar from '../components/NavBar.vue'
</script>

<template>
  <div id="basicLayout">
    <a-layout style="height: 400px">
      <a-layout-header class="header">
        <NavBar />
      </a-layout-header>
      <a-layout-content class="content">
        <router-view />
      </a-layout-content>
      <a-layout-footer class="footer">版权信息</a-layout-footer>
    </a-layout>
  </div>
</template>

<style scoped>

#basicLayout .header{
  margin-bottom: 16px;
}

#basicLayout .content{
  background-color: aqua;
  margin-bottom: 16px;
}

#basicLayout .footer{
  background-color: red;
  bottom: 0;
  padding: 16px;
  position: absolute;
  left: 0;
  right: 0;
  text-align: center;
}

</style>
