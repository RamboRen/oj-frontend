import { defineStore } from 'pinia'
import {  ref } from 'vue'

interface User{
  username: string,
}

export const useUserStore = defineStore('user', () => {
  const loginUser = ref({username: "未登录"})
  function getLoginUser() {
    updateUser({username:"xiaobai"})
  }
  function updateUser(payload:User){
    loginUser.value = payload
  }

  return { loginUser, getLoginUser,updateUser}
})