import { PermissionFlagsBits, ButtonStyle } from 'discord.js';
import { infoEmbed } from '../../utils/embedBuilder.js';
import { createButton, createButtonRow } from '../../utils/buttonBuilder.js';
import emojis from '../../config/emojis.js';
import TicketConfig from '../../database/models/TicketConfig.js';

export default {
  name: 'ticket',
  description: 'Manage ticket system',
  category: 'ticket',
  permissions: [PermissionFlagsBits.ManageChannels],
  cooldown: 3000,
  async execute(client, message, args) {
    let config = await TicketConfig.findOne({ guildId: message.guild.id });
    if (!config) {
      config = await TicketConfig.create({ guildId: message.guild.id });
    }

    const activeTickets = config.tickets.filter(t => !t.closedAt).length;
    const closedTickets = config.tickets.filter(t => t.closedAt).length;

    const embed = infoEmbed('Ticket System',
      `${emojis.ticket} **Ticket System**\n\n` +
      `**Ticket Panels:** ${config.panels.length}\n` +
      `**Active Tickets:** ${activeTickets}\n` +
      `**Closed Tickets:** ${closedTickets}\n` +
      `**Total Tickets:** ${config.tickets.length}\n\n` +
      `**Commands:**\n` +
      `\`!ticket panel setup\` - Create ticket panel\n` +
      `\`!ticket panel list\` - List all panels\n` +
      `\`!ticket create\` - Create manual ticket\n` +
      `\`!ticket close\` - Close current ticket\n` +
      `\`!ticket add <user>\` - Add user to ticket\n` +
      `\`!ticket remove <user>\` - Remove user from ticket`
    );

    const buttons = createButtonRow(
      createButton('ticket_panel', 'Create Panel', ButtonStyle.Success, emojis.plus),
      createButton('ticket_list', 'View Panels', ButtonStyle.Primary, emojis.info),
      createButton('ticket_create', 'Manual Create', ButtonStyle.Secondary, emojis.ticket),
      createButton('ticket_settings', 'Settings', ButtonStyle.Secondary, emojis.settings)
    );

    await message.reply({ embeds: [embed], components: [buttons] });
  }
};
