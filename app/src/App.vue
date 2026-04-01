<template>
  <HelloWorld v-if="var1"/>
  <button @click="toggleVar1">Toggle</button>
</template>

<script>
import HelloWorld from './components/HelloWorld.vue'
import { ref } from 'vue'
export default {
  name: 'App',
  components: {
    HelloWorld
  },

  setup() {

    const var1 = ref(true)
    
    const toggleVar1 = () => {
      var1.value = !var1.value
    }

    return {
      var1,
      toggleVar1
    }

  }
}
</script>

