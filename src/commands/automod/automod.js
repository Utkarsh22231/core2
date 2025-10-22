import { PermissionFlagsBits, ButtonStyle } from 'discord.js';
import { infoEmbed } from '../../utils/embedBuilder.js';
import { createButton, createButtonRow } from '../../utils/buttonBuilder.js';
import emojis from '../../config/emojis.js';
import AutomodConfig from '../../database/models/AutomodConfig.js';

export default {
  name: 'automod',
  description: 'Manage auto-moderation system',
  category: 'automod',
  permissions: [PermissionFlagsBits.ManageGuild],
  cooldown: 3000,
  async execute(client, message, args) {
    let config = await AutomodConfig.findOne({ guildId: message.guild.id });
    if (!config) {
      config = await AutomodConfig.create({ guildId: message.guild.id });
    }

    const embed = infoEmbed('Auto-Moderation',
      `${emojis.automod} **Auto-Moderation System**\n\n` +
      `**Anti-Spam:** ${config.antiSpam.enabled ? emojis.online : emojis.offline}\n` +
      `**Anti-Link:** ${config.antiLink.enabled ? emojis.online : emojis.offline}\n` +
      `**Anti-Bad Words:** ${config.antiBadWords.enabled ? emojis.online : emojis.offline}\n` +
      `**Anti-Zalgo:** ${config.antiZalgo.enabled ? emojis.online : emojis.offline}\n` +
      `**Anti-Caps:** ${config.antiCaps.enabled ? emojis.online : emojis.offline}\n\n` +
      `**Whitelisted Users:** ${config.whitelistedUsers.length}\n` +
      `**Whitelisted Roles:** ${config.whitelistedRoles.length}\n\n` +
      `**Commands:**\n` +
      `\`!automod antispam\` - Configure anti-spam\n` +
      `\`!automod antilink\` - Configure anti-link\n` +
      `\`!automod badwords\` - Configure bad words filter\n` +
      `\`!automod whitelist\` - Manage whitelist`
    );

    const buttons = createButtonRow(
      createButton('automod_antispam', 'Anti-Spam', ButtonStyle.Primary, emojis.shield),
      createButton('automod_antilink', 'Anti-Link', ButtonStyle.Primary, emojis.link),
      createButton('automod_badwords', 'Bad Words', ButtonStyle.Primary, emojis.warning),
      createButton('automod_whitelist', 'Whitelist', ButtonStyle.Secondary, emojis.user)
    );

    await message.reply({ embeds: [embed], components: [buttons] });
  }
};
