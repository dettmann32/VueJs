<template>
    <div>
        <div>
            <h2>Shopping Cart</h2>
            <p>Items in cart: {{ $store.getters.cartItemCount }}</p>
            <p>Total Price: ${{ $store.getters.cartTotalPrice }}</p>
        </div>

        <div>
            <h3>Cart Items:</h3>
            <ul>
                <li v-for="(item, index) in cart" :key="index">
                    {{ item.name }} - ${{ item.price }}
                </li>
            </ul>
        </div>
    </div>

</template>
<script>
export default {
    name: 'AppCart',

    data() {
        return {
            cart: this.$store.state.cart
        }
    }
}
</script>