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
