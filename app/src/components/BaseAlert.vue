<template>
    <div>
        <p :class="['alert', alertClass]">
            <slot></slot>

            <button @click="onClick">
                Close
            </button>
        </p>
    </div>
</template>

<script>

export default {
  name: 'BaseAlert',

  props: {
    variant: {
    
      type: String,
      required: true
    }
  },

    computed: {
        alertClass() {
            return this.variant ? `alert-${this.variant}` : '';
        }
    },

    methods: {
        onClick() {
            this.$emit('close');
        }
    }
}
</script>

<style>
    div {
        margin: 20px;
        display: flex;
        justify-content: espace-between;

    }
  .alert {
    padding: 10px;
    margin: 10px 0;
    border: 1px solid transparent;
    border-radius: 4px;
  }

  .alert-success {
    color: #155724;
    background-color: #d4edda;
    border-color: #c3e6cb;
  }

  .alert-warning {
    color: #856404;
    background-color: #fff3cd;
    border-color: #ffeaa7;
  }

  .alert-danger {
    color: #721c24;
    background-color: #f8d7da;
    border-color: #f5c6cb;
  }

  button {
    margin-left: 20px;
    padding: 5px 10px;
    border: none;
    background-color: #ccc;
    cursor: pointer;
  }

  button:hover {
    background-color: #bbb;
  }

  
</style>