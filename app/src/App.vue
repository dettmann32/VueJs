<template>
  <div>
    <h1>{{ message }}</h1>
  </div>

</template>

<script>

export default {
  name: 'App',
  components: {
   
  },

  data() {
    return {
      message: 'Hello Vue!'
    }
  },

  beforeCreate() {
    console.log('beforeCreate');
    console.log('Message:', this.message); // undefined
    console.log('DOM element:', this.$el); // undefined
  },
  created() {
    console.log('created');
    console.log('Message:', this.message); // Hello Vue!
    console.log('DOM element:', this.$el); // undefined
  },
  beforeMount() {
    console.log('beforeMount');
    console.log('Message:', this.message); // Hello Vue!
    console.log('DOM element:', this.$el); // null
  },
  mounted() {
    console.log('mounted');
    console.log('Message:', this.message); // Hello Vue!
    console.log('DOM element:', this.$el); // <div>...</div>

  },
  beforeUnmount() {
    console.log('beforeUnmount');
    console.log('DOM element:', this.$el); // <div>...</div>
  },
  unmounted() {
    console.log('unmounted'); 
    console.log('DOM element:', this.$el); // null
  }
}
</script>

<style>

</style>
