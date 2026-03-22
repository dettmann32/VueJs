<template>
  <div >
    <h1 v-if="$slots.title"><slot name="title"></slot></h1>
    <p style="color: red;" v-if="$slots.content"><slot name="content"></slot></p>
    <p v-if="$slots.default"><slot></slot></p>

  </div>
</template>

<script>
export default {
  name: 'HelloWorld',
  props: {
    
  }
}
</script>

<style scoped>

</style>
