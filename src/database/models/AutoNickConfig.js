import mongoose from 'mongoose';

const autoNickSchema = new mongoose.Schema({
  guildId: { type: String, required: true, unique: true },
  enabled: { type: Boolean, default: false },
  format: { type: String, default: '[Member] {username}' },
  ignoredRoles: [{ type: String }],
  ignoredUsers: [{ type: String }],
  applyOnJoin: { type: Boolean, default: true },
  variables: {
    memberCount: { type: Boolean, default: true },
    username: { type: Boolean, default: true },
    discriminator: { type: Boolean, default: true }
  },
  updatedAt: { type: Date, default: Date.now }
});

export default mongoose.model('AutoNickConfig', autoNickSchema);
