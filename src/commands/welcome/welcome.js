import { PermissionFlagsBits, ButtonStyle } from 'discord.js';
import { infoEmbed, successEmbed, errorEmbed } from '../../utils/embedBuilder.js';
import { createButton, createButtonRow } from '../../utils/buttonBuilder.js';
import emojis from '../../config/emojis.js';
import WelcomeConfig from '../../database/models/WelcomeConfig.js';

export default {
  name: 'welcome',
  description: 'Manage welcome messages and autoroles',
  category: 'welcome',
  permissions: [PermissionFlagsBits.ManageGuild],
  cooldown: 3000,
  async execute(client, message, args) {
    let config = await WelcomeConfig.findOne({ guildId: message.guild.id });
    if (!config) {
      config = await WelcomeConfig.create({ guildId: message.guild.id });
    }

    const channelDisplay = config.welcome.channel 
      ? `<#${config.welcome.channel}>`
      : 'Not Set';

    const embed = infoEmbed('Welcome System',
      `${emojis.welcome} **Welcome & Autorole System**\n\n` +
      `**Welcome Status:** ${config.welcome.enabled ? emojis.online : emojis.offline}\n` +
      `**Welcome Channel:** ${channelDisplay}\n` +
      `**Embed Enabled:** ${config.welcome.embedEnabled ? emojis.check : emojis.cross}\n\n` +
      `**Autoroles:**\n` +
      `${emojis.user} **Humans:** ${config.autorole.humans.length} role(s)\n` +
      `${emojis.mod} **Bots:** ${config.autorole.bots.length} role(s)\n\n` +
      `**Current Message:**\n` +
      `${config.welcome.message}\n\n` +
      `**Variables:**\n` +
      `\`{user}\` - User mention\n` +
      `\`{username}\` - Username\n` +
      `\`{server}\` - Server name\n` +
      `\`{memberCount}\` - Member count\n\n` +
      `**Commands:**\n` +
      `\`!welcome setup <channel>\` - Set welcome channel\n` +
      `\`!welcome test\` - Test welcome message\n` +
      `\`!welcome edit <message>\` - Edit message\n` +
      `\`!autorole humans add <role>\` - Add human autorole`
    );

    const buttons = createButtonRow(
      createButton('welcome_setup', 'Setup', ButtonStyle.Primary, emojis.settings),
      createButton('welcome_test', 'Test', ButtonStyle.Secondary, emojis.info),
      createButton('welcome_edit', 'Edit Message', ButtonStyle.Secondary, emojis.edit),
      createButton('welcome_autorole', 'Autoroles', ButtonStyle.Primary, emojis.role)
    );

    await message.reply({ embeds: [embed], components: [buttons] });
  }
};
