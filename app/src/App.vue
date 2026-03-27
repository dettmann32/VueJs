<template>
  <img alt="Vue logo" src="./assets/logo.png">
  <p>{{ user.name }}</p>
</template>

<script>

export default {
  name: 'App',
  components: {
  },

  data() {
    return {
      user : this.$store.state.user
    }
  },
  created(){
    console.log(this.$store.state.user.name);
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
