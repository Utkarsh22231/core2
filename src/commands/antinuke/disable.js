import { PermissionFlagsBits } from 'discord.js';
import { successEmbed, errorEmbed } from '../../utils/embedBuilder.js';
import emojis from '../../config/emojis.js';
import AntiNukeConfig from '../../database/models/AntiNukeConfig.js';

export default {
  name: 'antinuke-disable',
  description: 'Disable anti-nuke protection',
  category: 'antinuke',
  permissions: [PermissionFlagsBits.Administrator],
  cooldown: 3000,
  async execute(client, message, args) {
    let config = await AntiNukeConfig.findOne({ guildId: message.guild.id });
    if (!config) {
      config = await AntiNukeConfig.create({ guildId: message.guild.id });
    }

    if (!config.enabled) {
      return message.reply({ embeds: [errorEmbed('Already Disabled', 'Anti-nuke protection is already disabled.')] });
    }

    config.enabled = false;
    config.updatedAt = new Date();
    await config.save();

    const embed = successEmbed('Anti-Nuke Disabled',
      `${emojis.warning} Anti-nuke protection has been disabled.\n\n` +
      `Your server is no longer protected.\nUse \`!antinuke enable\` to re-enable protection.`
    );

    await message.reply({ embeds: [embed] });
  }
};
