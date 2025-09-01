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
