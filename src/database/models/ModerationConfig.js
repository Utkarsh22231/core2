import mongoose from 'mongoose';

const moderationConfigSchema = new mongoose.Schema({
  guildId: { type: String, required: true, unique: true },
  warns: [{
    userId: String,
    moderatorId: String,
    reason: String,
    timestamp: { type: Date, default: Date.now }
  }],
  mutes: [{
    userId: String,
    moderatorId: String,
    reason: String,
    expiresAt: Date,
    timestamp: { type: Date, default: Date.now }
  }],
  bans: [{
    userId: String,
    moderatorId: String,
    reason: String,
    timestamp: { type: Date, default: Date.now }
  }],
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
}, { timestamps: true });

export default mongoose.model('ModerationConfig', moderationConfigSchema);
