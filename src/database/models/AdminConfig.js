import mongoose from 'mongoose';

const adminConfigSchema = new mongoose.Schema({
  guildId: { type: String, required: true, unique: true },
  admins: [{ type: String }],
  extraOwners: [{ type: String }],
  mainRoles: [{ type: String }],
  modRole: { type: String, default: null },
  nightMode: {
    enabled: { type: Boolean, default: false },
    auto: { type: Boolean, default: false },
    logChannel: { type: String, default: null }
  },
  whitelist: [{ type: String }],
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
}, { timestamps: true });

export default mongoose.model('AdminConfig', adminConfigSchema);
