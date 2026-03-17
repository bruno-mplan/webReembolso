<template>
  <div id="app">
    <ReembolsoParticles />
    <Loading v-if="$store.state.load.isloading" />
    <main class="app-main">
      <router-view :key="$route.fullPath" />
    </main>
    <footer class="app-footer">
      <span>© {{ new Date().getFullYear() }} Mplan Sistemas</span>
    </footer>
  </div>
</template>

<script>
import Loading from './components/Loading/Loading.vue'
import ReembolsoParticles from './components/ReembolsoParticles.vue'
export default {
  name: 'App',
  components: { Loading, ReembolsoParticles }
};
</script>

<style>
#app {
  position: relative;
  z-index: 1;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

.app-main {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-height: 0;
  position: relative;
  z-index: 1;
}

.app-footer {
  position: relative;
  z-index: 1;
  padding: 18px 16px 22px;
  text-align: center;
  color: #94a3b8;
  font-size: 0.8125rem;
}
</style>