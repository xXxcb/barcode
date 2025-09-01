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
