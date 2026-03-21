<template>
  <div v-for="(user, index) in users"  :key="index">
    <h1>user: {{ index }}</h1>
    <h2>{{ user.name }}</h2>
    <p>{{ user.email }}</p>
    <img v-if="user.img" :src="user.img">
    <p v-else >No image available</p>
  </div>
  
</template>

<script>

export default {
  name: 'App',
  components: {
    
  },

  data() {
    return {
      altImg: 'Placeholder Image',
      imgSrc: 'https://placehold.co/600x400',
      users: [{
        name: 'John Doe',
        email: 'john.doe@example.com',
        img:'https://placehold.co/600x400'
      },
      {
        name: 'Jane Doe',
        email: 'jane.doe@example.com',
        img:'https://placehold.co/600x400'
      },
      {
        name: 'Bob Smith',
        email: 'bob.smith@example.com'
      }]
    }
  }
}
</script>

<style>

</style>
