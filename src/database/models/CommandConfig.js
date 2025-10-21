import mongoose from 'mongoose';

const commandConfigSchema = new mongoose.Schema({
  guildId: { type: String, required: true, unique: true },
  disabledCommands: [{
    name: String,
    disabledAt: { type: Date, default: Date.now }
  }],
  bypassRoles: [{ type: String }],
  bypassUsers: [{ type: String }],
  cooldowns: {
    type: Map,
    of: Number,
    default: {}
  },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
}, { timestamps: true });

export default mongoose.model('CommandConfig', commandConfigSchema);
