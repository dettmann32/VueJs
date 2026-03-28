<template>
  <div class="hello">
    <AppProducts></AppProducts>
  </div>
</template>

<script>
import AppProducts from './AppProducts.vue';
export default {
  name: 'HelloWorld',
  props: {
    msg: String
  },

  components: {
    AppProducts
  }

}
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style scoped>

</style>
