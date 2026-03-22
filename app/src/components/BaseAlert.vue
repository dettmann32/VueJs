<template>
    <div :class="baseAlert">
        BaseAlert: {{ variant }}
    </div>
</template>

<script>  
    export default {
        name: 'BaseAlert',
        components: {
            
        },

        props: ['variant'],

        computed: {
            baseAlert() {
                return `base-alert ${this.variant}`;
            }
        }
    }
</script>

<style scoped>
    .base-alert {
        padding: 10px;
        border: 1px solid #ccc;
        border-radius: 4px;
    }
    .success {
        background-color: #dff0d8;
        border-color: #d6e9c6;
        color: #3c763d;
    }

</style>