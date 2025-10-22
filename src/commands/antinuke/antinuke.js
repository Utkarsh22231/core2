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
    const subcommand = args[0]?.toLowerCase();
    
    let config = await AntiNukeConfig.findOne({ guildId: message.guild.id });
    if (!config) {
      config = await AntiNukeConfig.create({ guildId: message.guild.id });
    }

    // Handle enable subcommand
    if (subcommand === 'enable') {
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

      return message.reply({ embeds: [embed] });
    }

    // Handle disable subcommand
    if (subcommand === 'disable') {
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

      return message.reply({ embeds: [embed] });
    }

    // Handle whitelist subcommand
    if (subcommand === 'whitelist') {
      const action = args[1]?.toLowerCase();
      const user = message.mentions.users.first();

      if (!action || !['add', 'remove', 'list'].includes(action)) {
        return message.reply({ 
          embeds: [errorEmbed('Invalid Action', 'Use: `!antinuke whitelist <add|remove|list> <user>`')] 
        });
      }

      if (action === 'add') {
        if (!user) {
          return message.reply({ embeds: [errorEmbed('No User', 'Please mention a user to whitelist.')] });
        }

        if (config.whitelistedUsers.includes(user.id)) {
          return message.reply({ embeds: [errorEmbed('Already Whitelisted', 'This user is already whitelisted.')] });
        }

        config.whitelistedUsers.push(user.id);
        await config.save();

        return message.reply({
          embeds: [successEmbed('User Whitelisted', `${emojis.success} ${user.tag} has been whitelisted.`)]
        });
      }

      if (action === 'remove') {
        if (!user) {
          return message.reply({ embeds: [errorEmbed('No User', 'Please mention a user to remove from whitelist.')] });
        }

        if (!config.whitelistedUsers.includes(user.id)) {
          return message.reply({ embeds: [errorEmbed('Not Whitelisted', 'This user is not whitelisted.')] });
        }

        config.whitelistedUsers = config.whitelistedUsers.filter(id => id !== user.id);
        await config.save();

        return message.reply({
          embeds: [successEmbed('User Removed', `${emojis.success} ${user.tag} has been removed from whitelist.`)]
        });
      }

      if (action === 'list') {
        if (config.whitelistedUsers.length === 0) {
          return message.reply({ embeds: [infoEmbed('No Whitelisted Users', 'No users are currently whitelisted.')] });
        }

        const userList = await Promise.all(
          config.whitelistedUsers.map(async (id, index) => {
            const u = await client.users.fetch(id).catch(() => null);
            return u ? `${index + 1}. ${u.tag} (${id})` : `${index + 1}. Unknown User (${id})`;
          })
        );

        return message.reply({
          embeds: [infoEmbed('Whitelisted Users', userList.join('\n'))]
        });
      }
    }

    // Default: show panel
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
