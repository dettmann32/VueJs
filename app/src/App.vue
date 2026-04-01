<template>
  <img alt="Vue logo" src="./assets/logo.png" @click="changeName()">
  <HelloWorld msg="Welcome to Your Vue.js App"/>
  {{ name }} <br><br>
  full name: {{ fullName }}

  <button></button>
</template>

<script>
import { computed, ref, watch } from 'vue'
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

    const user = ref({
      name: 'John',
      lastname: 'Doe'
    })

    const fullName = computed(() => {
      return `${user.value.name} ${user.value.lastname}`
    })

    watch(name, (newValue) => {
      console.log('Name changed:', newValue)
    })

    return {
      name,
      changeName,
      user,
      fullName
    }
  }
}
</script>

<style>

</style>
