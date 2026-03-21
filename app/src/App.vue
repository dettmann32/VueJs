<template>
  <div>
    paginate: {{ paginate }}
    <select v-model="paginate">
      <option value="5">5</option>
      <option value="10">10</option>
      <option value="15">15</option>
    </select>
  </div>
</template>

<script>


export default {
  name: 'App',
  components: {
    
  },
  data() {
    return {
     paginate: 5 
    }
  },

  watch: {
    paginate() {
      this.paginatedAjax();
    }
  },

  methods: {
    paginatedAjax(){
        console.log('paginatedAjax called with paginate:', this.paginate);
    }
  }
}
</script>

<style>

</style>
