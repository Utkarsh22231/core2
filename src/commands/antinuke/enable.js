import { PermissionFlagsBits } from 'discord.js';
import { successEmbed, errorEmbed } from '../../utils/embedBuilder.js';
import emojis from '../../config/emojis.js';
import AntiNukeConfig from '../../database/models/AntiNukeConfig.js';

export default {
  name: 'antinuke-enable',
  description: 'Enable anti-nuke protection',
  category: 'antinuke',
  permissions: [PermissionFlagsBits.Administrator],
  cooldown: 3000,
  async execute(client, message, args) {
    let config = await AntiNukeConfig.findOne({ guildId: message.guild.id });
    if (!config) {
      config = await AntiNukeConfig.create({ guildId: message.guild.id });
    }

    if (config.enabled) {
      return message.reply({ embeds: [errorEmbed('Already Enabled', 'Anti-nuke protection is already enabled.')] });
    }

    config.enabled = true;
    config.updatedAt = new Date();
    await config.save();

    const embed = successEmbed('Anti-Nuke Enabled',
      `${emojis.success} Anti-nuke protection has been enabled.\n\n` +
      `Your server is now protected against:\n` +
      `${emojis.check} Unauthorized channel deletions/creations\n` +
      `${emojis.check} Unauthorized role deletions/creations\n` +
      `${emojis.check} Mass bans and kicks\n` +
      `${emojis.check} Webhook abuse\n` +
      `${emojis.check} Suspicious bot additions\n\n` +
      `Use \`!antinuke whitelist <user>\` to whitelist trusted users.`
    );

    await message.reply({ embeds: [embed] });
  }
};
