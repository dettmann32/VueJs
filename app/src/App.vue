<template>
  <div v-for="item in items" :key="item.id">
    {{ item.text }}
  </div>
</template>

<script>


export default {
  name: 'App',
  components: {
  
  },
  data() {
    return {
      items: [
        { text: 'Item 1', id: 1 },
        { text: 'Item 2', id: 2 },
        { text: 'Item 3', id: 3 }
      ]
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
