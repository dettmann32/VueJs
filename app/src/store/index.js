import { createStore } from 'vuex'

export default createStore({
  state: {
    user:{
      name: 'John Doe',
      email: 'email@example.com'
    }
  },
  getters: {
  },
  mutations: {
    updateUser(state, payload) {
      state.user.name = payload.name;
      state.user.email = payload.email;
    }
  },
  // action is used for async operations, but here we just commit the mutation directly
  actions: {

    updateUser({ commit }, payload) {
      commit('updateUser', payload);
    }
  },
  modules: {
  }
})
