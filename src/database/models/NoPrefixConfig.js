import mongoose from 'mongoose';

const noPrefixSchema = new mongoose.Schema({
  guildId: {
    type: String,
    required: true,
  },
  userId: {
    type: String,
    required: true,
  },
  addedBy: {
    type: String,
    required: true,
  },
  addedAt: {
    type: Date,
    default: Date.now,
  },
  expiresAt: {
    type: Date,
    default: null,
  },
  lifetime: {
    type: Boolean,
    default: false,
  },
});

noPrefixSchema.index({ guildId: 1, userId: 1 }, { unique: true });
noPrefixSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

export default mongoose.model('NoPrefixConfig', noPrefixSchema);
