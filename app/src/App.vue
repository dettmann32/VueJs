<template>
 
  <HelloWorld>
    <template #title>
      <h1>Hello World</h1>
    </template>
    <template #content>
      <p>This is a content slot.</p>
    </template>
    <p>This is a default slot.</p>
  </HelloWorld>
</template>

<script>
import HelloWorld from './components/HelloWorld.vue'

export default {
  name: 'App',
  components: {
    HelloWorld
  }
}
</script>

<style>

</style>
