import mongoose from 'mongoose';

const automodSchema = new mongoose.Schema({
  guildId: { type: String, required: true, unique: true },
  antiSpam: {
    enabled: { type: Boolean, default: false },
    maxMessages: { type: Number, default: 5 },
    timeWindow: { type: Number, default: 5000 },
    punishment: { type: String, enum: ['mute', 'kick', 'ban', 'warn'], default: 'mute' },
    ignoredChannels: [{ type: String }],
    ignoredRoles: [{ type: String }]
  },
  antiLink: {
    enabled: { type: Boolean, default: false },
    allowedDomains: [{ type: String }],
    punishment: { type: String, enum: ['delete', 'mute', 'kick', 'ban'], default: 'delete' },
    ignoredChannels: [{ type: String }],
    ignoredRoles: [{ type: String }]
  },
  antiBadWords: {
    enabled: { type: Boolean, default: false },
    words: [{ type: String }],
    punishment: { type: String, enum: ['delete', 'mute', 'warn'], default: 'delete' },
    ignoredChannels: [{ type: String }],
    ignoredRoles: [{ type: String }]
  },
  antiZalgo: {
    enabled: { type: Boolean, default: false },
    punishment: { type: String, enum: ['delete', 'mute', 'warn'], default: 'delete' }
  },
  antiCaps: {
    enabled: { type: Boolean, default: false },
    percentage: { type: Number, default: 70 },
    minLength: { type: Number, default: 10 },
    punishment: { type: String, enum: ['delete', 'warn'], default: 'delete' }
  },
  whitelistedUsers: [{ type: String }],
  whitelistedRoles: [{ type: String }],
  logChannel: { type: String, default: null },
  updatedAt: { type: Date, default: Date.now }
});

export default mongoose.model('AutomodConfig', automodSchema);
