import { PermissionFlagsBits, ButtonStyle } from 'discord.js';
import { infoEmbed, successEmbed, errorEmbed } from '../../utils/embedBuilder.js';
import { createButton, createButtonRow } from '../../utils/buttonBuilder.js';
import emojis from '../../config/emojis.js';
import AntiNukeConfig from '../../database/models/AntiNukeConfig.js';

export default {
  name: 'antinuke',
  description: 'Manage anti-nuke protection system',
  category: 'antinuke',
  permissions: [PermissionFlagsBits.Administrator],
  cooldown: 3000,
  async execute(client, message, args) {
    let config = await AntiNukeConfig.findOne({ guildId: message.guild.id });
    if (!config) {
      config = await AntiNukeConfig.create({ guildId: message.guild.id });
    }

    const statusText = config.enabled ? `${emojis.online} Enabled` : `${emojis.offline} Disabled`;
    const recoveryText = config.recovery.enabled ? `${emojis.online} Enabled` : `${emojis.offline} Disabled`;

    const embed = infoEmbed('Anti-Nuke Protection',
      `${emojis.antinuke} **Anti-Nuke System**\n\n` +
      `**Status:** ${statusText}\n` +
      `**Recovery:** ${recoveryText}\n` +
      `**Whitelisted Users:** ${config.whitelistedUsers.length}\n` +
      `**Punishment:** ${config.settings.punishment}\n\n` +
      `**Protected Actions:**\n` +
      `${config.settings.antiChannelDelete ? emojis.check : emojis.cross} Channel Deletion\n` +
      `${config.settings.antiChannelCreate ? emojis.check : emojis.cross} Channel Creation\n` +
      `${config.settings.antiRoleDelete ? emojis.check : emojis.cross} Role Deletion\n` +
      `${config.settings.antiRoleCreate ? emojis.check : emojis.cross} Role Creation\n` +
      `${config.settings.antiBan ? emojis.check : emojis.cross} Bans\n` +
      `${config.settings.antiKick ? emojis.check : emojis.cross} Kicks\n` +
      `${config.settings.antiWebhook ? emojis.check : emojis.cross} Webhooks\n` +
      `${config.settings.antiBot ? emojis.check : emojis.cross} Bot Additions\n\n` +
      `**Commands:**\n` +
      `\`!antinuke enable\` - Enable protection\n` +
      `\`!antinuke disable\` - Disable protection\n` +
      `\`!antinuke config\` - Configure settings\n` +
      `\`!antinuke whitelist <user>\` - Whitelist user\n` +
      `\`!antinuke recovery\` - Configure recovery`
    );

    const buttons = createButtonRow(
      createButton('antinuke_enable', 'Enable', ButtonStyle.Success, emojis.check),
      createButton('antinuke_disable', 'Disable', ButtonStyle.Danger, emojis.cross),
      createButton('antinuke_config', 'Configure', ButtonStyle.Primary, emojis.settings),
      createButton('antinuke_whitelist', 'Whitelist', ButtonStyle.Secondary, emojis.shield)
    );

    await message.reply({ embeds: [embed], components: [buttons] });
  }
};
