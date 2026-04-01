<template>
  <div>
    store: {{ user}}

    <button @click="updateUser">Update User</button>
  </div>
</template>

<script>
export default {
  name: 'HelloWorld',
  data() {
    return {
    }
  },

  computed: {
    user() {
      return this.$store.state.user
    }
  },

  methods: {
    updateUser(){
      this.$store.commit('updateUser', { name: 'Jane Doe', email: 'jane@example.com' })
    }
  }
  
}
</script>

