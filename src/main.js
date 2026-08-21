import { createApp } from 'vue'
import App from './App.vue'
import router from './router' // Ton fichier router.js

const app = createApp(App)

app.use(router) 
app.mount('#app')