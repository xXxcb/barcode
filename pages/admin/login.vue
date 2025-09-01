<template>
  <div>
    <h2>Admin Login</h2>
    <form @submit.prevent="loginAdmin">
      <div>
        <label for="username">Username:</label>
        <input type="text" id="username" v-model="username" required>
      </div>
      <div>
        <label for="password">Password:</label>
        <input type="password" id="password" v-model="password" required>
      </div>
      <button type="submit">Login</button>
    </form>
    <p v-if="message">{{ message }}</p>
  </div>
</template>

<script>
export default {
  data() {
    return {
      username: ,
      password: ,
      message:
    };
  },
  methods: {
    async loginAdmin() {
      try {
        const response = await fetch(/api/admin/login, {
          method: POST,
          headers: {
            Content-Type: application/json
          },
          body: JSON.stringify({
            username: this.username,
            password: this.password
          })
        });
        const data = await response.json();
        if (data.token) {
          localStorage.setItem(token, data.token);
          this.$router.push(/admin/dashboard);
        } else {
          this.message = data.message;
        }
      } catch (error) {
        this.message = An error occurred during login.;
        console.error(error);
      }
    }
  }
};
</script>
