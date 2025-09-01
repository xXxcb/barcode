<template>
  <div>
    <h2>Check-in</h2>
    <form @submit.prevent="checkinUser">
      <div>
        <label for="email">Email (Barcode):</label>
        <input type="email" id="email" v-model="email" required>
      </div>
      <div>
        <label for="code">Unique Code:</label>
        <input type="text" id="code" v-model="code" required>
      </div>
      <button type="submit">Check-in</button>
    </form>
    <p v-if="message">{{ message }}</p>
  </div>
</template>

<script>
export default {
  data() {
    return {
      email: ,
      code: ,
      message:
    };
  },
  methods: {
    async checkinUser() {
      try {
        const response = await fetch(/api/checkin, {
          method: POST,
          headers: {
            Content-Type: application/json
          },
          body: JSON.stringify({
            email: this.email,
            code: this.code
          })
        });
        const data = await response.json();
        this.message = data.message;
      } catch (error) {
        this.message = An error occurred during check-in.;
        console.error(error);
      }
    }
  }
};
</script>
