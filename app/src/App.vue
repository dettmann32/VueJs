<template>
  <nav :class="{'notHome': !isHome, 'home': isHome}">
    <ul>
      <li><a href="#">Home</a></li>
      <li><a href="#">About</a></li>
      <li><a href="#">Contact</a></li>
    </ul>
  </nav>
  <h1 :class="[{'title':true}, classVar, classVar2]">Titulo do class com v-bind</h1>

  <p :style="style">Lorem ipsum dolor sit, amet consectetur adipisicing elit. Natus beatae, nulla explicabo nemo eveniet reprehenderit officia! Et labore delectus quidem autem recusandae, sint, ipsam tempora, dicta qui incidunt voluptates in.</p>
</template>

<script>

export default {
  name: 'App',
  components: {
   
  },

  data() {
    return {
      classVar: ['title', 'title2'],
      classVar2: 'title3',
      isHome: true,
      style: {
        color: 'green',
        fontSize: '18px',
        fontFamily: 'Arial, Helvetica, sans-serif'
      }
      
    }
  }
}
</script>

<style>

.title {
  color: red;
  font-size: 24px;
}

.title2 {
  text-align: center;
}

.title3 {
  color: blue;
  font-family: 'Lucida Sans', 'Lucida Sans Regular', 'Lucida Grande', 'Lucida Sans Unicode', Geneva, Verdana, sans-serif;
}

.home {
  background-color: lightgray;
  padding: 10px;
}

.notHome {
  background-color: white;
  padding: 10px;
}

</style>
