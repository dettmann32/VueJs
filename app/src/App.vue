<template>
  <div>
    <div>
      <h1>Two Way Data Binding</h1>
      <input type="text" v-model="name">
      <br>
      <p>{{ name }}</p>
    </div>
    <br><br>
    <div>
      <label for="sports">Sports</label>
      <select v-model="sport" name="sports" id="sports">
        <option value="">Escolha</option>
        <option value="football">Football</option>
        <option value="cricket">Cricket</option>
        <option value="hockey">Hockey</option>
      </select>

      <br>

      <p>Sport selecionado: {{ sport }}</p>
    </div>

    <br><br>

    <label for="newsletter">Newsletter</label>
    <input type="radio" v-model="newsletter" id="newsletter" value="yes"> sim
    <input type="radio" v-model="newsletter" id="newsletter" value="no"> não
    <br>
    <p>Newsletter: {{ newsletter }}</p>

    <div>
      <label for="colors">Cores</label>
      <input type="checkbox" v-model="colors" id="colors" value="red"> Red
      <input type="checkbox" v-model="colors" id="colors" value="green"> Green
      <input type="checkbox" v-model="colors" id="colors" value="blue"> Blue
      <br>
      <p>Cores selecionadas: <span>{{ colors.join(', ') }}</span></p>
    </div>
  </div>

</template>

<script>


export default {
  name: 'App',
  components: {

  },
  data() {
    return {
      name: 'Vue.js',
      sport: '',
      newsletter: '',
      colors: []
    }
  }
}
</script>

<style></style>
