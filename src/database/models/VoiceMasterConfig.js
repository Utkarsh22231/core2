import mongoose from 'mongoose';

const voiceMasterSchema = new mongoose.Schema({
  guildId: { type: String, required: true, unique: true },
  parentChannel: { type: String, default: null },
  joinToCreateChannel: { type: String, default: null },
  tempChannels: [{
    channelId: { type: String },
    ownerId: { type: String },
    createdAt: { type: Date, default: Date.now }
  }],
  defaultSettings: {
    userLimit: { type: Number, default: 0 },
    bitrate: { type: Number, default: 64 },
    channelName: { type: String, default: '{username}\'s Channel' }
  },
  enabled: { type: Boolean, default: false },
  updatedAt: { type: Date, default: Date.now }
});

export default mongoose.model('VoiceMasterConfig', voiceMasterSchema);
