<template>
  <img alt="Vue logo" src="./assets/logo.png" @click="changeName()">
  <HelloWorld msg="Welcome to Your Vue.js App"/>
  {{ name }}
</template>

<script>
import HelloWorld from './components/HelloWorld.vue'

let name = 'Vue.js'

const changeName = () => {
  alert('Name changed!')
  name = 'Vue 3'
}

export default {
  name: 'App',
  components: {
    HelloWorld
  },



  setup() {
    return {
      name,
      changeName
    }
  }
}
</script>

<style>

</style>
