<template>
  <div>
    <h1>{{ fullName }}</h1>
    <p>Email: {{ user.email }}</p>
    <br><br>

    <h2>Todo List Não Completadas</h2>

    <ul>
      <li v-for="todo in notCompletedTodos" :key="todo.id">
        {{ todo.todo }} - pending
      </li>
    </ul>

    <br><br>

    <h2>Todo List Completadas</h2>
    <ul>
      <li v-for="todo in completedTodos" :key="todo.id">
        {{ todo.todo }} - completed
      </li>
    </ul>

    <br><br>

    <div v-for="todo in notCompletedTodos" :key="todo.id">


      <input v-model="todo.completed" type="checkbox"> {{ todo.todo }}
    </div>

  </div>
</template>

<script>

export default {
  name: 'App',
  components: {

  },
  data() {
    return {
      user: {
        name: 'John',
        lastname: 'Doe',
        email: 'john.doe@example.com'
      },

      todos: []
    }
  },

  computed: {
    fullName() {
      return `${this.user.name} ${this.user.lastname}`;
    },

    notCompletedTodos() {
      return this.todos.filter(todo => !todo.completed)
    },

    completedTodos() {
      return this.todos.filter(todo => todo.completed)
    }
  },

  async mounted() {

    const data = await fetch('https://dummyjson.com/todos')
      .then(res => res.json());

    this.todos = data.todos;


  }
}
</script>

<style></style>
