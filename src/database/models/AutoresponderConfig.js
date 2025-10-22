import mongoose from 'mongoose';

const autoresponderSchema = new mongoose.Schema({
  guildId: { type: String, required: true, unique: true },
  responders: [{
    trigger: { type: String, required: true },
    response: { type: String, required: true },
    embedEnabled: { type: Boolean, default: false },
    embedColor: { type: String, default: '#5865F2' },
    deleteAfter: { type: Number, default: 0 },
    enabled: { type: Boolean, default: true },
    createdBy: { type: String },
    createdAt: { type: Date, default: Date.now }
  }],
  wildcardEnabled: { type: Boolean, default: false },
  updatedAt: { type: Date, default: Date.now }
});

export default mongoose.model('AutoresponderConfig', autoresponderSchema);
