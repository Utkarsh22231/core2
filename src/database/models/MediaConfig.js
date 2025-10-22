import mongoose from 'mongoose';

const mediaSchema = new mongoose.Schema({
  guildId: { type: String, required: true, unique: true },
  channels: [{ type: String }],
  whitelistedRoles: [{ type: String }],
  whitelistedUsers: [{ type: String }],
  allowedTypes: {
    images: { type: Boolean, default: true },
    videos: { type: Boolean, default: true },
    links: { type: Boolean, default: false },
    embeds: { type: Boolean, default: false }
  },
  deleteNonMedia: { type: Boolean, default: true },
  warningMessage: { type: Boolean, default: true },
  updatedAt: { type: Date, default: Date.now }
});

export default mongoose.model('MediaConfig', mediaSchema);
