import mongoose from 'mongoose';

const antiNukeSchema = new mongoose.Schema({
  guildId: { type: String, required: true, unique: true },
  enabled: { type: Boolean, default: false },
  whitelistedUsers: [{ type: String }],
  settings: {
    antiChannelDelete: { type: Boolean, default: true },
    antiChannelCreate: { type: Boolean, default: true },
    antiRoleDelete: { type: Boolean, default: true },
    antiRoleCreate: { type: Boolean, default: true },
    antiBan: { type: Boolean, default: true },
    antiKick: { type: Boolean, default: true },
    antiWebhook: { type: Boolean, default: true },
    antiBot: { type: Boolean, default: true },
    punishment: { type: String, enum: ['ban', 'kick', 'strip'], default: 'ban' }
  },
  recovery: {
    enabled: { type: Boolean, default: true },
    autoRecover: { type: Boolean, default: true }
  },
  logs: [{
    type: { type: String },
    executor: { type: String },
    target: { type: String },
    action: { type: String },
    timestamp: { type: Date, default: Date.now }
  }],
  updatedAt: { type: Date, default: Date.now }
});

export default mongoose.model('AntiNukeConfig', antiNukeSchema);
