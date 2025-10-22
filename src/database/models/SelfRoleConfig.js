import mongoose from 'mongoose';

const selfRoleSchema = new mongoose.Schema({
  guildId: { type: String, required: true, unique: true },
  panels: [{
    messageId: { type: String },
    channelId: { type: String },
    title: { type: String, default: 'Self Roles' },
    description: { type: String, default: 'Select roles below' },
    embedColor: { type: String, default: '#5865F2' },
    roles: [{
      roleId: { type: String },
      emoji: { type: String },
      label: { type: String },
      description: { type: String }
    }],
    maxRoles: { type: Number, default: 0 },
    requiredRoles: [{ type: String }],
    createdAt: { type: Date, default: Date.now }
  }],
  updatedAt: { type: Date, default: Date.now }
});

export default mongoose.model('SelfRoleConfig', selfRoleSchema);
