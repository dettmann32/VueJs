<template>
  <img alt="Vue logo" src="./assets/logo.png">
  <HelloWorld data-vue="atributo" @update:msg="updateMsg" :msg=msg />
</template>

<script>
import HelloWorld from './components/HelloWorld.vue'
import { ref } from 'vue';

export default {
  name: 'App',
  components: {
    HelloWorld
  },

  setup(){
    const msg = ref("Welcome to Your Vue.js App");

    const updateMsg = (newMsg) => {
      msg.value = newMsg;
    }

    return {
      msg,
      updateMsg
    }
  }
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
