import { PermissionFlagsBits } from 'discord.js';
import { successEmbed, errorEmbed, infoEmbed } from '../../utils/embedBuilder.js';
import { createButton, createButtonRow, createSelectMenu, createSelectMenuRow } from '../../utils/buttonBuilder.js';
import { ButtonStyle } from 'discord.js';
import emojis from '../../config/emojis.js';
import AdminConfig from '../../database/models/AdminConfig.js';

export default {
  name: 'admin',
  description: 'Manage server admins',
  category: 'admin',
  permissions: [PermissionFlagsBits.Administrator],
  cooldown: 3000,
  async execute(client, message, args) {
    const subcommand = args[0]?.toLowerCase();

    let adminConfig = await AdminConfig.findOne({ guildId: message.guild.id });
    if (!adminConfig) {
      adminConfig = await AdminConfig.create({ guildId: message.guild.id });
    }

    if (!subcommand) {
      const embed = infoEmbed('Admin Management',
        `${emojis.admin} **Admin System**\n\n` +
        `**Current Admins:** ${adminConfig.admins.length}\n` +
        `**Extra Owners:** ${adminConfig.extraOwners.length}\n` +
        `**Main Roles:** ${adminConfig.mainRoles.length}\n\n` +
        `**Usage:**\n` +
        `\`!admin add <user>\` - Add admin\n` +
        `\`!admin remove <user>\` - Remove admin\n` +
        `\`!admin list\` - List all admins\n` +
        `\`!admin reset\` - Reset all admins`
      );

      const buttons = createButtonRow(
        createButton('admin_add', 'Add Admin', ButtonStyle.Success, emojis.plus),
        createButton('admin_remove', 'Remove Admin', ButtonStyle.Danger, emojis.minus),
        createButton('admin_list', 'View List', ButtonStyle.Primary, emojis.info),
        createButton('admin_reset', 'Reset All', ButtonStyle.Danger, emojis.trash)
      );

      return message.reply({ embeds: [embed], components: [buttons] });
    }

    if (subcommand === 'add') {
      const user = message.mentions.users.first();

      if (!user) {
        return message.reply({ embeds: [errorEmbed('Invalid User', 'Please mention a user to add as admin.')] });
      }

      if (adminConfig.admins.includes(user.id)) {
        return message.reply({ embeds: [errorEmbed('Already Admin', 'This user is already an admin.')] });
      }

      adminConfig.admins.push(user.id);
      await adminConfig.save();

      return message.reply({
        embeds: [successEmbed('Admin Added', `${emojis.success} ${user.tag} has been added as an admin.`)]
      });
    }

    if (subcommand === 'remove') {
      const user = message.mentions.users.first();

      if (!user) {
        return message.reply({ embeds: [errorEmbed('Invalid User', 'Please mention a user to remove from admins.')] });
      }

      if (!adminConfig.admins.includes(user.id)) {
        return message.reply({ embeds: [errorEmbed('Not Admin', 'This user is not an admin.')] });
      }

      adminConfig.admins = adminConfig.admins.filter(id => id !== user.id);
      await adminConfig.save();

      return message.reply({
        embeds: [successEmbed('Admin Removed', `${emojis.success} ${user.tag} has been removed from admins.`)]
      });
    }

    if (subcommand === 'list') {
      const adminsList = await Promise.all(
        adminConfig.admins.map(async (id, index) => {
          const user = await client.users.fetch(id).catch(() => null);
          return user ? `${index + 1}. ${user.tag} (${id})` : `${index + 1}. Unknown User (${id})`;
        })
      );

      const embed = infoEmbed('Admin List',
        adminsList.length > 0 ? adminsList.join('\n') : 'No admins configured.'
      );

      return message.reply({ embeds: [embed] });
    }

    if (subcommand === 'reset') {
      adminConfig.admins = [];
      await adminConfig.save();

      return message.reply({
        embeds: [successEmbed('Admins Reset', `${emojis.success} All admins have been removed.`)]
      });
    }
  }
};
