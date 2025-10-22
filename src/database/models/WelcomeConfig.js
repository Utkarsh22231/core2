import mongoose from 'mongoose';

const welcomeSchema = new mongoose.Schema({
  guildId: { type: String, required: true, unique: true },
  welcome: {
    enabled: { type: Boolean, default: false },
    channel: { type: String, default: null },
    message: { type: String, default: 'Welcome {user} to {server}!' },
    embedEnabled: { type: Boolean, default: true },
    embedColor: { type: String, default: '#5865F2' },
    embedTitle: { type: String, default: 'Welcome!' },
    embedDescription: { type: String, default: 'Welcome {user} to {server}!' },
    embedThumbnail: { type: Boolean, default: true },
    embedFooter: { type: String, default: 'Member #{memberCount}' }
  },
  autorole: {
    humans: [{ type: String }],
    bots: [{ type: String }]
  },
  updatedAt: { type: Date, default: Date.now }
});

export default mongoose.model('WelcomeConfig', welcomeSchema);
