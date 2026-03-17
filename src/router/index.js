import Vue from 'vue';
import VueRouter from 'vue-router';
import { getTheme, applyTheme } from '../theme';
import SolicitacaoReembolsoPage from '../pages/SolicitacaoReembolsoPage.vue';
import SolicitacaoReembolsoFormPage from '../pages/SolicitacaoReembolsoFormPage.vue';

Vue.use(VueRouter);

const routes = [
  {
    path: '/',
    name: 'SolicitacaoReembolso',
    component: SolicitacaoReembolsoPage
  },
  {
    path: '/form',
    name: 'SolicitacaoReembolsoForm',
    component: SolicitacaoReembolsoFormPage
  },
  {
    path: '/:client',
    name: 'SolicitacaoReembolsoCliente',
    component: SolicitacaoReembolsoPage,
    props: true
  },
  {
    path: '/:client/form',
    name: 'SolicitacaoReembolsoFormCliente',
    component: SolicitacaoReembolsoFormPage,
    props: true
  },
  {
    path: '*',
    redirect: '/'
  }
];

const router = new VueRouter({
  mode: 'history',
  base: import.meta.env.BASE_URL,
  routes
});

router.beforeEach((to, from, next) => {
  const client = to.params.client;
  if (client) {
    const theme = getTheme(client);
    if (theme) applyTheme(theme);
  }
  next();
});

export default router; 