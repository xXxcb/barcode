import User from '../../models/User';

export default defineEventHandler(async (event) => {
  try {
    // The auth middleware has already verified the token
    // and added the adminId to the event context.
    // We can add extra checks here if needed, for example,
    // to make sure the user is an admin.
    // For now, we will just return all users.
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
