import { createEmbed, infoEmbed } from '../../utils/embedBuilder.js';
import { createButton, createButtonRow, createSelectMenu, createSelectMenuRow } from '../../utils/buttonBuilder.js';
import { ButtonStyle } from 'discord.js';
import emojis from '../../config/emojis.js';
import settings from '../../config/settings.js';

export default {
  name: 'help',
  description: 'Display all available commands',
  aliases: ['h', 'commands'],
  category: 'utility',
  cooldown: 3000,
  async execute(client, message, args) {
    const categories = [
      { label: 'Admin', value: 'admin', emoji: emojis.admin, description: 'Server administration commands' },
      { label: 'Anti-Nuke', value: 'antinuke', emoji: emojis.antinuke, description: 'Server protection commands' },
      { label: 'Auto Mod', value: 'automod', emoji: emojis.automod, description: 'Automated moderation' },
      { label: 'Moderation', value: 'moderation', emoji: emojis.mod, description: 'Moderation commands' },
      { label: 'Logs', value: 'logs', emoji: emojis.logs, description: 'Server logging system' },
      { label: 'Custom Role', value: 'customrole', emoji: emojis.role, description: 'Custom role management' },
      { label: 'Utility', value: 'utility', emoji: emojis.utility, description: 'Useful utility commands' },
      { label: 'Giveaways', value: 'giveaways', emoji: emojis.giveaway, description: 'Giveaway system' },
      { label: 'Auto Responder', value: 'autoresponder', emoji: emojis.settings, description: 'Auto response system' },
      { label: 'Welcome', value: 'welcome', emoji: emojis.welcome, description: 'Welcome & autorole' },
      { label: 'Voice Master', value: 'voicemaster', emoji: emojis.voice, description: 'Voice channel management' },
      { label: 'Ticket', value: 'ticket', emoji: emojis.ticket, description: 'Ticket system' },
      { label: 'Sticky', value: 'sticky', emoji: emojis.pin, description: 'Sticky messages' },
      { label: 'Self Role', value: 'selfrole', emoji: emojis.role, description: 'Self-assignable roles' },
      { label: 'Media', value: 'media', emoji: emojis.image, description: 'Media only channels' },
      { label: 'Auto Nick', value: 'autonick', emoji: emojis.user, description: 'Auto nickname system' },
      { label: 'Fun', value: 'fun', emoji: emojis.fun, description: 'Fun commands' },
      { label: 'Backup', value: 'backup', emoji: emojis.backup, description: 'Server backup system' }
    ];

    const embed = createEmbed('info',
      `${emojis.info} Utility Core Help`,
      `Welcome to **Utility Core**! A feature-rich Discord bot with 300+ commands.\n\n` +
      `**Prefix:** \`${settings.prefix}\`\n` +
      `**Total Commands:** ${client.commands.size}\n` +
      `**Categories:** ${categories.length}\n\n` +
      `Select a category from the menu below to view commands.`
    )
    .setThumbnail(client.user.displayAvatarURL())
    .addFields(
      { name: '📚 Categories', value: categories.map(c => `${c.emoji} ${c.label}`).slice(0, 9).join('\n'), inline: true },
      { name: '\u200b', value: categories.map(c => `${c.emoji} ${c.label}`).slice(9).join('\n'), inline: true }
    );

    const selectMenu = createSelectMenu(
      'help_category',
      'Select a category',
      categories
    );

    const buttons = createButtonRow(
      createButton('help_home', 'Home', ButtonStyle.Primary, emojis.info),
      createLinkButton('https://discord.gg/support', 'Support', emojis.link),
      createLinkButton('https://discord.com/oauth2/authorize?client_id=YOUR_BOT_ID', 'Invite', emojis.link)
    );

    await message.reply({
      embeds: [embed],
      components: [createSelectMenuRow(selectMenu), buttons]
    });
  }
};

function createLinkButton(url, label, emoji) {
  const { createLinkButton: linkBtn } = require('../../utils/buttonBuilder.js');
  return linkBtn(url, label, emoji);
}
