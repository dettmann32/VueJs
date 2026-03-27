import { createStore } from 'vuex'

export default createStore({
  state: {
    user: {
      name: 'John Doe'
    }
  },
  getters: {
  },
  mutations: {

    storeUser(state, newUser) {
      state.user.name = newUser.name;
      console.log('User stored in Vuex:', state.user.name);
    }
  },
  actions: {
  },
  modules: {
  } 
})
