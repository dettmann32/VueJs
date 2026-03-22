<template>
  <div >
    <BaseAlert variant="success" @close="handleClose" v-if="showAlert">
      This is a success alert!
    </BaseAlert>

    <BaseAlert variant="warning" @close="handleClose" v-if="showAlert">
      This is a warning alert!
    </BaseAlert>

    <BaseAlert variant="danger" @close="handleClose" v-if="showAlert">
      This is a danger alert!
    </BaseAlert>
  </div>
</template>

<script>
import BaseAlert from './components/BaseAlert.vue';
export default {
  name: 'App',
  components: {
    BaseAlert
  },

  data() {
    return {
      showAlert: true
    };
  },

  methods: {
      handleClose() {
          this.showAlert = false;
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
