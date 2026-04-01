<template>
  <img alt="Vue logo" src="./assets/logo.png" @click="changeName()">
  <HelloWorld msg="Welcome to Your Vue.js App"/>
  {{ name }}
</template>

<script>
import { ref } from 'vue'
import HelloWorld from './components/HelloWorld.vue'


export default {
  name: 'App',
  components: {
    HelloWorld
  },



  setup() {
    const name = ref('Vue.js')

    const changeName = () => {
      alert('Name changed!')
      name.value = 'Vue 3'
    }

    return {
      name,
      changeName
    }
  }
}
</script>

<style>

</style>
