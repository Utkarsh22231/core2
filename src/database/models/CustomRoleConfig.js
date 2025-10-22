import mongoose from 'mongoose';

const customRoleSchema = new mongoose.Schema({
  guildId: { type: String, required: true, unique: true },
  roles: [{
    userId: { type: String, required: true },
    roleId: { type: String, required: true },
    createdAt: { type: Date, default: Date.now }
  }],
  requiredRoles: [{ type: String }],
  maxRoles: { type: Number, default: 1 },
  enabled: { type: Boolean, default: true },
  updatedAt: { type: Date, default: Date.now }
});

export default mongoose.model('CustomRoleConfig', customRoleSchema);
