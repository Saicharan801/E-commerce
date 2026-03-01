import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import router from './routes'
import store from './stores'

createApp(App).use(store).use(router).mount('#app')
