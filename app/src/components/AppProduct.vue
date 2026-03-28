<template>  
    <div>
        produto
        <h2>{{ product.name }}</h2>
        <p>Price: ${{ product.price }}</p>
        <button @click="addToCart">Add to Cart</button>
    </div>
</template>

<script>
export default {
    name: 'AppProduct',

    props: {
        product: {
            type: Object,
            required: true
        }
    },

    methods: {
        addToCart() {
            this.$store.commit('addToCart', this.product);
        }
    }
}
</script>