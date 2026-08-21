import { createRouter, createWebHistory } from 'vue-router';
import Home from './views/Home.vue';
import PaginaDue from './views/PaginaDue.vue';
import Visualizzazione from './views/Visualizzazione.vue';
import Gestione from './views/Gestione.vue';

const routes = [
  { path: '/', component: Home },
  { path: '/pagina-due', component: PaginaDue },
  { path: '/visualizzazione', component: Visualizzazione },
  { path: '/gestione', component: Gestione }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;