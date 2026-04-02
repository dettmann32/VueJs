<template>
  <div>
    msg: {{ msg }} <br><br>
    <button @click="updateMsg">Update msg</button>
  </div>
</template>

<script>
export default {
  name: 'HelloWorld',
  props: {
    msg: String
  },

  setup(props, context) {
    console.log(context);
    console.log(props.msg);

    const updateMsg = () => {
      context.emit('update:msg', 'Hello Vue 3');
    }

    return {
      updateMsg
    }
  }
}
</script>



