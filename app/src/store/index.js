import { createStore } from 'vuex'

export default createStore({
  state: {
    user: {
      name: 'John Doe'
    },

    products:[
      { id: 1, name: 'Product 1', price: 10 },
      { id: 2, name: 'Product 2', price: 20 },
      { id: 3, name: 'Product 3', price: 30 },
      
    ],

    cart:[]
  },
  getters: {
  },
  mutations: {

    storeUser(state, newUser) {
      state.user.name = newUser.name;
      console.log('User stored in Vuex:', state.user.name);
    },

    addToCart(state, product) {
      state.cart.push(product);
      console.log('Product added to cart:', product.name);
    }
  },
  actions: {
  },
  modules: {
  } 
})
