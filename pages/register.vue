<template>
  <div>
    <h2>User Registration</h2>
    <form @submit.prevent="registerUser">
      <div>
        <label for="name">Name:</label>
        <input type="text" id="name" v-model="name" required>
      </div>
      <div>
        <label for="company">Company:</label>
        <input type="text" id="company" v-model="company" required>
      </div>
      <div>
        <label for="email">Email:</label>
        <input type="email" id="email" v-model="email" required>
      </div>
      <div>
        <label for="phone">Phone:</label>
        <input type="tel" id="phone" v-model="phone" required>
      </div>
      <button type="submit">Register</button>
    </form>
    <p v-if="message">{{ message }}</p>
  </div>
</template>

<script>
export default {
  data() {
    return {
      name: ,
      company: ,
      email: ,
      phone: ,
      message:
    };
  },
  methods: {
    async registerUser() {
      try {
        const response = await fetch(/api/register, {
          method: POST,
          headers: {
            Content-Type: application/json
          },
          body: JSON.stringify({
            name: this.name,
            company: this.company,
            email: this.email,
            phone: this.phone
          })
        });
        const data = await response.json();
        this.message = data.message;
      } catch (error) {
        this.message = An error occurred during registration.;
        console.error(error);
      }
    }
  }
};
</script>
