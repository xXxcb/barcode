<template>
  <div>
    <h2>Admin Dashboard</h2>
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Company</th>
          <th>Email</th>
          <th>Phone</th>
          <th>Check-in Status</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="user in users" :key="user._id">
          <td>{{ user.name }}</td>
          <td>{{ user.company }}</td>
          <td>{{ user.email }}</td>
          <td>{{ user.phone }}</td>
          <td>{{ user.checkin ? Checked-in : Not checked-in }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script>
export default {
  data() {
    return {
      users: []
    };
  },
  async created() {
    try {
      const token = localStorage.getItem(token);
      if (!token) {
        this.$router.push(/admin/login);
        return;
      }

      const response = await fetch(/api/users, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        this.users = data;
      } else {
        console.error(Failed to fetch users);
      }
    } catch (error) {
      console.error(An error occurred while fetching users, error);
    }
  }
};
</script>
