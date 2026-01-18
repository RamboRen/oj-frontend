import Home from '../components/Home.vue'
import About from '../components/About.vue'

export const routes = [
  {
    path: '/',
    component: Home,
    name: '主页'
  },
  {
    path: '/about',
    component: About,
    name: '关于'
  },
]
