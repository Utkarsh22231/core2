import mongoose from 'mongoose';

const logsSchema = new mongoose.Schema({
  guildId: { type: String, required: true, unique: true },
  channels: {
    moderation: { type: String, default: null },
    server: { type: String, default: null },
    member: { type: String, default: null },
    channel: { type: String, default: null },
    role: { type: String, default: null },
    message: { type: String, default: null },
    voice: { type: String, default: null }
  },
  enabled: {
    moderation: { type: Boolean, default: false },
    server: { type: Boolean, default: false },
    member: { type: Boolean, default: false },
    channel: { type: Boolean, default: false },
    role: { type: Boolean, default: false },
    message: { type: Boolean, default: false },
    voice: { type: Boolean, default: false }
  },
  ignoredChannels: [{ type: String }],
  ignoredRoles: [{ type: String }],
  updatedAt: { type: Date, default: Date.now }
});

export default mongoose.model('LogsConfig', logsSchema);
