<template>
  Com v-if 
  <TheHeader v-if="showHeader"/>
  Com v-show
  <TheHeader v-show="showHeader"/>

  Nome: {{name}}

  <h1>Tipo de usuário</h1>
  <div v-if="accesLevel === 0">
    <p>Usuário comum</p>
  </div>
  <div v-else-if="accesLevel === 1">
    <p>Usuário admin</p>
  </div>
  <div v-else>
    <p>Usuário desconhecido</p>
  </div>

  <img alt="Vue logo" src="./assets/logo.png">
  <HelloWorld msg="Welcome to Your Vue.js App"/>
</template>

<script>
import HelloWorld from './components/HelloWorld.vue'
import TheHeader from './components/TheHeader.vue'



export default {
  name: 'App',

  components: {
    HelloWorld,
    TheHeader
  },

  data() {
    return {
      showHeader: true,
      name: 'Algum nome',
      accesLevel: 1
    }
  },
}
</script>

<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
  margin-top: 60px;
}
</style>
