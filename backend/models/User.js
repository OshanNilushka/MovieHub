const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['member', 'admin'], default: 'member' } // Admin ද Member ද කියලා බලන්නේ මෙතනින්
}, { timestamps: true });

module.exports = mongoose.Schema.apps?.User || mongoose.model('User', UserSchema);