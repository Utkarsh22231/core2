import { EmbedBuilder, PermissionFlagsBits, ButtonStyle } from 'discord.js';
import { colors } from '../../config/colors.js';
import { emojis } from '../../config/emojis.js';
import { createButton, createButtonRow } from '../../utils/buttonBuilder.js';
import CustomRoleConfig from '../../database/models/CustomRoleConfig.js';

export default {
  name: 'customrole',
  aliases: ['cr', 'crole'],
  description: 'Manage custom role system',
  category: 'customrole',
  permissions: [PermissionFlagsBits.Administrator],
  cooldown: 3,
  async execute(message, args, client) {
    const subcommand = args[0]?.toLowerCase();

    let config = await CustomRoleConfig.findOne({ guildId: message.guild.id });
    if (!config) {
      config = await CustomRoleConfig.create({ guildId: message.guild.id });
    }

    if (!subcommand) {
      const embed = new EmbedBuilder()
        .setColor(colors.utility)
        .setTitle(`${emojis.role} Custom Role System`)
        .setDescription('Allow users to create and manage their own custom roles')
        .addFields(
          { name: `${emojis.settings} Status`, value: config.enabled ? `${emojis.online} Enabled` : `${emojis.offline} Disabled`, inline: true },
          { name: `${emojis.user} Custom Roles`, value: `${config.customRoles.length}`, inline: true },
          { name: `${emojis.role} Required Role`, value: config.requiredRole ? `<@&${config.requiredRole}>` : 'None', inline: true }
        )
        .addFields({
          name: `${emojis.list} Commands`,
          value: '`customrole add <user>` - Give custom role\n' +
                 '`customrole remove <user>` - Remove custom role\n' +
                 '`customrole list` - View all custom roles\n' +
                 '`customrole reqrole <role>` - Set required role\n' +
                 '`customrole reset` - Reset all'
        });

      const buttons = createButtonRow(
        createButton('cr_add', 'Add Role', ButtonStyle.Success, emojis.plus),
        createButton('cr_list', 'View All', ButtonStyle.Primary, emojis.list),
        createButton('cr_config', 'Config', ButtonStyle.Secondary, emojis.settings)
      );

      return message.reply({ embeds: [embed], components: [buttons] });
    }

    switch(subcommand) {
      case 'add':
        return handleAdd(message, args.slice(1), config);
      case 'remove':
        return handleRemove(message, args.slice(1), config);
      case 'list':
        return handleList(message, config);
      case 'reqrole':
        return handleReqRole(message, args.slice(1), config);
      case 'reset':
        return handleReset(message, config);
      default:
        return message.reply({
          embeds: [
            new EmbedBuilder()
              .setColor(colors.error)
              .setDescription(`${emojis.error} Unknown subcommand. Use \`customrole\` to see available options.`)
          ]
        });
    }
  }
};

async function handleAdd(message, args, config) {
  const user = message.mentions.users.first() || await message.client.users.fetch(args[0]).catch(() => null);

  if (!user) {
    return message.reply({
      embeds: [
        new EmbedBuilder()
          .setColor(colors.error)
          .setDescription(`${emojis.error} Please mention a user or provide a valid user ID.`)
      ]
    });
  }

  if (config.customRoles.some(cr => cr.userId === user.id)) {
    return message.reply({
      embeds: [
        new EmbedBuilder()
          .setColor(colors.warning)
          .setDescription(`${emojis.warning} **${user.tag}** already has a custom role.`)
      ]
    });
  }

  config.customRoles.push({
    userId: user.id,
    roleId: null,
    createdAt: new Date()
  });
  await config.save();

  return message.reply({
    embeds: [
      new EmbedBuilder()
        .setColor(colors.success)
        .setDescription(`${emojis.success} **${user.tag}** can now create a custom role!`)
        .setTimestamp()
    ]
  });
}

async function handleRemove(message, args, config) {
  const user = message.mentions.users.first() || await message.client.users.fetch(args[0]).catch(() => null);

  if (!user) {
    return message.reply({
      embeds: [
        new EmbedBuilder()
          .setColor(colors.error)
          .setDescription(`${emojis.error} Please mention a user or provide a valid user ID.`)
      ]
    });
  }

  const index = config.customRoles.findIndex(cr => cr.userId === user.id);

  if (index === -1) {
    return message.reply({
      embeds: [
        new EmbedBuilder()
          .setColor(colors.warning)
          .setDescription(`${emojis.warning} **${user.tag}** doesn't have a custom role.`)
      ]
    });
  }

  config.customRoles.splice(index, 1);
  await config.save();

  return message.reply({
    embeds: [
      new EmbedBuilder()
        .setColor(colors.success)
        .setDescription(`${emojis.success} Removed custom role from **${user.tag}**`)
        .setTimestamp()
    ]
  });
}

async function handleList(message, config) {
  if (config.customRoles.length === 0) {
    return message.reply({
      embeds: [
        new EmbedBuilder()
          .setColor(colors.warning)
          .setDescription(`${emojis.warning} No custom roles configured.`)
      ]
    });
  }

  const roleList = await Promise.all(
    config.customRoles.map(async (cr, index) => {
      const user = await message.client.users.fetch(cr.userId).catch(() => null);
      const userName = user ? user.tag : `Unknown (${cr.userId})`;
      const role = cr.roleId ? `<@&${cr.roleId}>` : 'Not created';
      return `**${index + 1}.** ${userName}\n└ Role: ${role}`;
    })
  );

  const embed = new EmbedBuilder()
    .setColor(colors.utility)
    .setTitle(`${emojis.list} Custom Roles`)
    .setDescription(roleList.join('\n\n'))
    .setFooter({ text: `Total: ${config.customRoles.length} custom role(s)` })
    .setTimestamp();

  return message.reply({ embeds: [embed] });
}

async function handleReqRole(message, args, config) {
  const role = message.mentions.roles.first() || message.guild.roles.cache.get(args[0]);

  if (!role) {
    const current = config.requiredRole ? `<@&${config.requiredRole}>` : 'Not set';
    return message.reply({
      embeds: [
        new EmbedBuilder()
          .setColor(colors.info)
          .setDescription(`${emojis.info} **Required Role:** ${current}\n\nUse: \`customrole reqrole <role>\` to set`)
      ]
    });
  }

  config.requiredRole = role.id;
  await config.save();

  return message.reply({
    embeds: [
      new EmbedBuilder()
        .setColor(colors.success)
        .setDescription(`${emojis.success} Required role set to ${role}`)
        .setTimestamp()
    ]
  });
}

async function handleReset(message, config) {
  config.customRoles = [];
  config.requiredRole = null;
  await config.save();

  return message.reply({
    embeds: [
      new EmbedBuilder()
        .setColor(colors.success)
        .setDescription(`${emojis.success} Custom role system has been reset.`)
        .setTimestamp()
    ]
  });
}
