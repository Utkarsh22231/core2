import mongoose from 'mongoose';

const giveawaySchema = new mongoose.Schema({
  guildId: { type: String, required: true },
  channelId: { type: String, required: true },
  messageId: { type: String, required: true },
  prize: { type: String, required: true },
  winners: { type: Number, default: 1 },
  hostId: { type: String, required: true },
  endsAt: { type: Date, required: true },
  ended: { type: Boolean, default: false },
  participants: [{ type: String }],
  winnerIds: [{ type: String }],
  requirements: {
    requiredRoles: [{ type: String }],
    requiredMessages: { type: Number, default: 0 },
    requiredLevel: { type: Number, default: 0 }
  },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('GiveawayConfig', giveawaySchema);
