import mongoose from 'mongoose';

const stickySchema = new mongoose.Schema({
  guildId: { type: String, required: true },
  channelId: { type: String, required: true },
  message: { type: String, required: true },
  embedEnabled: { type: Boolean, default: true },
  embedColor: { type: String, default: '#5865F2' },
  lastMessageId: { type: String, default: null },
  createdBy: { type: String },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

stickySchema.index({ guildId: 1, channelId: 1 }, { unique: true });

export default mongoose.model('StickyConfig', stickySchema);
