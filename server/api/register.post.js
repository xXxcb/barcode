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
