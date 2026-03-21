<template>
  <button @click="handleClick">Click me</button>
  <br><br>
  <button v-on:click="handleClick()"> Click me. Só que com v-on</button>
  <br><br>
  <p @mouseover="handleMouseOver" @mouseout="handleMouseOut">Coloque o mouse encima</p>
</template>

<script>




export default {
  name: 'App',
  components: {
    
  },

  methods: {
    handleClick() {
      alert('Button clicked!');
    },

    handleMouseOver() {
      alert('Tira o maouse de mim');
    },
    handleMouseOut() {
      alert('Thanks');
    }
  }
}
</script>

<style>

</style>
