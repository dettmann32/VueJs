<template>
    <div >
        <h1>Minha View Usuário</h1>
        <p>Esta é a minha view personalizada.</p>
        <pre>
            <p>ID do Usuário: {{ $route.params.usuarioId }}</p>
        </pre>

        <button @click="login()">
            Login
        </button>
        
    </div>
</template>
<script>
export default {
  name: 'UsuarioView',

    data() {
        return {
            usuarioId: this.$route.params.usuarioId
        }
    },

    beforeMount() {
        console.log('Ajax do ID do Usuário:', this.usuarioId);
    },

    methods: {
        login() {
            alert('Login do usuário ' + this.usuarioId);
            this.$router.push('/');
        }
    }


 
}
</script>


