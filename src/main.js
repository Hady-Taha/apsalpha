import { createApp } from 'vue'
import '@fontsource-variable/archivo/wdth.css'
import '@fontsource-variable/alexandria'
import './styles/main.css'
import './lib/gsap'
import App from './App.vue'
import router from './router'

createApp(App).use(router).mount('#app')
