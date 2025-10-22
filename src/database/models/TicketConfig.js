import mongoose from 'mongoose';

const ticketSchema = new mongoose.Schema({
  guildId: { type: String, required: true, unique: true },
  panels: [{
    messageId: { type: String },
    channelId: { type: String },
    categoryId: { type: String },
    staffRoles: [{ type: String }],
    title: { type: String, default: 'Support Ticket' },
    description: { type: String, default: 'Click the button below to create a ticket' },
    buttonText: { type: String, default: 'Create Ticket' },
    buttonEmoji: { type: String, default: '🎟️' },
    embedColor: { type: String, default: '#5865F2' },
    maxTickets: { type: Number, default: 1 }
  }],
  tickets: [{
    channelId: { type: String },
    userId: { type: String },
    panelId: { type: String },
    createdAt: { type: Date, default: Date.now },
    closedAt: { type: Date, default: null },
    closedBy: { type: String, default: null }
  }],
  transcriptChannel: { type: String, default: null },
  updatedAt: { type: Date, default: Date.now }
});

export default mongoose.model('TicketConfig', ticketSchema);
