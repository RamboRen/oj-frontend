<script setup lang="ts">
import { routes } from '../router/routes.ts'
import { useRouter } from 'vue-router'
import { ref } from 'vue'
import { useUserStore } from '../stores/user.ts'

const router = useRouter()
const selectedKeys = ref(['/'])
router.afterEach((to) => {
  selectedKeys.value = [to.path]
})

const user = useUserStore()

const doMenuItemClick = (key: string) => {
  router.push({ path: key })
}

const login = () => {
  user.getLoginUser();
}
</script>

<template>
  <a-row class="globalHeader" align="center">
    <a-col flex="auto">
      <a-menu
        mode="horizontal"
        :selected-keys="selectedKeys"
        @menu-item-click="doMenuItemClick"
      >
        <a-menu-item
          key="0"
          :style="{ padding: 0, marginRight: '38px' }"
          disabled
        >
          <div class="title-bar">
            <div class="title">小白OJ</div>
          </div>
        </a-menu-item>
        <a-menu-item v-for="item in routes" :key="item.path">
          {{ item.name }}
        </a-menu-item>
      </a-menu>
    </a-col>
    <a-col id="userInfo" flex="100px" @click="login">{{ user.loginUser.username }}</a-col>
  </a-row>
</template>

<style scoped>
.title-bar {
  display: flex;
  align-items: center;
}

.title {
  color: #444;
  font-size: 26px;
  margin-left: 16px;
}

#userInfo {
  font-size: 16px;
}
</style>
