import { createMemoryHistory, createRouter } from 'vue-router'
import { routes } from './routes.ts'


const index = createRouter({
  history: createMemoryHistory(),
  routes
})

export default index
