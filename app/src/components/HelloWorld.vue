<template>
  <div >
    Ciclo de vida
    
  </div>
</template>

<script>
import { onMounted, onBeforeMount, onBeforeUnmount, onUnmounted } from 'vue'

export default {
  name: 'HelloWorld',
  
  setup(){
    onBeforeMount(() => {
      console.log('beforeMount')
    })

    onMounted(() => {
      console.log('onMounted')
    })

    onBeforeUnmount(() => {
      console.log('beforeUnmount')
    })

    onUnmounted(() => {
      console.log('onUnmounted')
    })
  }
}
</script>


