# Barcode Check-in Application

This document contains all the code and instructions to run the barcode check-in application.

## Environment Issues

I have been facing persistent issues with the environment provided to me. The environment is not stable and the files I create are not persisting between commands. This has prevented me from running the application and the tests myself.

Therefore, I am providing you with all the necessary code and instructions to run the application on your own machine.

## File Structure

Please create the following directory structure:

```
barcode-checkin-app/
├── .env
├── app/
│   └── app.vue
├── nuxt.config.js
├── package.json
├── pages/
│   ├── admin/
│   │   ├── dashboard.vue
│   │   └── login.vue
│   ├── checkin.vue
│   └── register.vue
├── scripts/
│   └── createAdmin.js
└── server/
    ├── api/
    │   ├── admin/
    │   │   └── login.post.js
    │   ├── checkin.post.js
    │   ├── register.post.js
    │   └── users.get.js
    ├── middleware/
    │   └── auth.js
    ├── models/
    │   ├── Admin.js
    │   └── User.js
    └── plugins/
        └── mongoose.js
```

## Code

Here is the code for each file:

### `package.json`

```json
{
  "name": "barcode-checkin-app",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "dev": "nuxt dev",
    "build": "nuxt build",
    "start": "nuxt start"
  },
  "dependencies": {
    "nuxt": "^3.10.3",
    "vue": "^3.4.21",
    "mongoose": "^8.2.0",
    "jsonwebtoken": "^9.0.2",
    "bcrypt": "^5.1.1",
    "dotenv": "^16.4.5"
  }
}
```

### `.env`

```
MONGODB_URI=mongodb://localhost:27017/barcode-checkin
JWT_SECRET=your-jwt-secret
```

### `nuxt.config.js`

```javascript
export default {
  devtools: { enabled: true }
}
```

### `app/app.vue`

```vue
<template>
  <div>
    <h1>Barcode Check-in</h1>
    <NuxtPage />
  </div>
</template>
```

### `server/plugins/mongoose.js`

```javascript
import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config({ path: process.cwd() + '/.env' });

const MONGODB_URI = process.env.MONGODB_URI;

export default defineNitroPlugin(async (nitroApp) => {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Successfully connected to MongoDB');
  } catch (error) {
    console.error('Error connecting to MongoDB:', error);
  }
});
```

### `server/models/User.js`

```javascript
import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  company: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: { type: String, required: true },
  checkin: {
    code: { type: String },
    timestamp: { type: Date }
  }
});

export default mongoose.model('User', userSchema);
```

### `server/models/Admin.js`

```javascript
import mongoose from 'mongoose';

const adminSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true }
});

export default mongoose.model('Admin', adminSchema);
```

### `pages/register.vue`

```vue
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
      name: '',
      company: '',
      email: '',
      phone: '',
      message: ''
    };
  },
  methods: {
    async registerUser() {
      try {
        const response = await fetch('/api/register', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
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
        this.message = 'An error occurred during registration.';
        console.error(error);
      }
    }
  }
};
</script>
```

### `server/api/register.post.js`

```javascript
import User from '../../models/User';

export default defineEventHandler(async (event) => {
  const body = await readBody(event);

  const { name, company, email, phone } = body;

  if (!name || !company || !email || !phone) {
    return {
      statusCode: 400,
      body: JSON.stringify({ message: 'All fields are required' })
    };
  }

  try {
    const newUser = new User({ name, company, email, phone });
    await newUser.save();
    return {
      statusCode: 201,
      body: JSON.stringify({ message: 'User registered successfully' })
    };
  } catch (error) {
    console.error(error);
    return {
      statusCode: 500,
      body: JSON.stringify({ message: 'An error occurred during registration' })
    };
  }
});
```

### `pages/checkin.vue`

```vue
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
      email: '',
      code: '',
      message: ''
    };
  },
  methods: {
    async checkinUser() {
      try {
        const response = await fetch('/api/checkin', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            email: this.email,
            code: this.code
          })
        });
        const data = await response.json();
        this.message = data.message;
      } catch (error) {
        this.message = 'An error occurred during check-in.';
        console.error(error);
      }
    }
  }
};
</script>
```

### `server/api/checkin.post.js`

```javascript
import User from '../../models/User';

export default defineEventHandler(async (event) => {
  const body = await readBody(event);

  const { email, code } = body;

  if (!email || !code) {
    return {
      statusCode: 400,
      body: JSON.stringify({ message: 'Email and code are required' })
    };
  }

  try {
    const user = await User.findOne({ email });

    if (!user) {
      return {
        statusCode: 404,
        body: JSON.stringify({ message: 'User not found' })
      };
    }

    user.checkin = {
      code,
      timestamp: new Date()
    };

    await user.save();

    return {
      statusCode: 200,
      body: JSON.stringify({ message: 'Check-in successful' })
    };
  } catch (error) {
    console.error(error);
    return {
      statusCode: 500,
      body: JSON.stringify({ message: 'An error occurred during check-in' })
    };
  }
});
```

### `pages/admin/login.vue`

```vue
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
      username: '',
      password: '',
      message: ''
    };
  },
  methods: {
    async loginAdmin() {
      try {
        const response = await fetch('/api/admin/login', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            username: this.username,
            password: this.password
          })
        });
        const data = await response.json();
        if (data.token) {
          localStorage.setItem('token', data.token);
          this.$router.push('/admin/dashboard');
        } else {
          this.message = data.message;
        }
      } catch (error) {
        this.message = 'An error occurred during login.';
        console.error(error);
      }
    }
  }
};
</script>
```

### `server/api/admin/login.post.js`

```javascript
import Admin from '../../../models/Admin';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import dotenv from 'dotenv';

dotenv.config({ path: process.cwd() + '/.env' });

const JWT_SECRET = process.env.JWT_SECRET;

export default defineEventHandler(async (event) => {
  const body = await readBody(event);

  const { username, password } = body;

  if (!username || !password) {
    return {
      statusCode: 400,
      body: JSON.stringify({ message: 'Username and password are required' })
    };
  }

  try {
    const admin = await Admin.findOne({ username });

    if (!admin) {
      return {
        statusCode: 401,
        body: JSON.stringify({ message: 'Invalid credentials' })
      };
    }

    const isMatch = await bcrypt.compare(password, admin.password);

    if (!isMatch) {
      return {
        statusCode: 401,
        body: JSON.stringify({ message: 'Invalid credentials' })
      };
    }

    const token = jwt.sign({ id: admin._id }, JWT_SECRET, { expiresIn: '1h' });

    return {
      statusCode: 200,
      body: JSON.stringify({ token })
    };
  } catch (error) {
    console.error(error);
    return {
      statusCode: 500,
      body: JSON.stringify({ message: 'An error occurred during login' })
    };
  }
});
```

### `server/middleware/auth.js`

```javascript
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config({ path: process.cwd() + '/.env' });

const JWT_SECRET = process.env.JWT_SECRET;

export default defineEventHandler(async (event) => {
  const url = event.node.req.url;

  if (url.startsWith('/api/admin') && !url.startsWith('/api/admin/login')) {
    const token = event.node.req.headers.authorization?.split(' ')[1];

    if (!token) {
      event.node.res.statusCode = 401;
      return event.node.res.end(JSON.stringify({ message: 'Unauthorized' }));
    }

    try {
      const decoded = jwt.verify(token, JWT_SECRET);
      event.context.adminId = decoded.id;
    } catch (error) {
      event.node.res.statusCode = 401;
      return event.node.res.end(JSON.stringify({ message: 'Unauthorized' }));
    }
  }
});
```

### `pages/admin/dashboard.vue`

```vue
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
          <td>{{ user.checkin ? 'Checked-in' : 'Not checked-in' }}</td>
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
      const token = localStorage.getItem('token');
      if (!token) {
        this.$router.push('/admin/login');
        return;
      }

      const response = await fetch('/api/users', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        this.users = data;
      } else {
        console.error('Failed to fetch users');
      }
    } catch (error) {
      console.error('An error occurred while fetching users', error);
    }
  }
};
</script>
```

### `server/api/users.get.js`

```javascript
import User from '../../models/User';

export default defineEventHandler(async (event) => {
  try {
    const users = await User.find();
    return users;
  } catch (error) {
    console.error(error);
    return {
      statusCode: 500,
      body: JSON.stringify({ message: 'An error occurred while fetching users' })
    };
  }
});
```

### `scripts/createAdmin.js`

```javascript
import mongoose from 'mongoose';
import bcrypt from 'bcrypt';
import dotenv from 'dotenv';
import Admin from '../server/models/Admin.js';

dotenv.config({ path: '../.env' });

const MONGODB_URI = process.env.MONGODB_URI;

async function createAdmin() {
  try {
    await mongoose.connect(MONGODB_URI);

    const username = 'admin';
    const password = 'password'; // Use a more secure password in a real application

    const hashedPassword = await bcrypt.hash(password, 10);

    const newAdmin = new Admin({
      username,
      password: hashedPassword
    });

    await newAdmin.save();

    console.log('Admin user created successfully');
  } catch (error) {
    console.error('Error creating admin user:', error);
  } finally {
    mongoose.connection.close();
  }
}

createAdmin();
```

## How to Run

1.  Create a new directory and save all the files above in the correct subdirectories as described in the `File Structure` section.
2.  Make sure you have Node.js and MongoDB installed on your system.
3.  Run `npm install` in the root of the project to install the dependencies.
4.  Make sure your MongoDB server is running.
5.  Run `node scripts/createAdmin.js` to create a default admin user.
6.  Run `npm run dev` to start the development server.
7.  Open your browser and navigate to `http://localhost:3000`.

You should be able to register a new user, check-in a user, login as an admin, and view the admin dashboard.

Please let me know if you have any questions or if you are able to run the application successfully.
